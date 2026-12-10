-- ==========================================================================
-- Granthika — Production PostgreSQL Schema, Seed Data, Concurrency RPCs & RLS
-- Run once in Supabase SQL Editor.
-- ==========================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- --------------------------------------------------------------------------
-- 1. Tables
-- --------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  roll_number TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('student', 'lecturer', 'librarian')) DEFAULT 'student',
  max_books INT NOT NULL DEFAULT 2,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS books (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  author TEXT NOT NULL,
  publisher TEXT,
  isbn TEXT,
  department TEXT NOT NULL,
  subject TEXT,
  level TEXT,
  tags TEXT[] DEFAULT '{}',
  description TEXT,
  rack TEXT NOT NULL,
  shelf TEXT NOT NULL,
  total_copies INT NOT NULL DEFAULT 1,
  available_copies INT NOT NULL DEFAULT 1 CHECK (available_copies >= 0),
  date_added DATE DEFAULT CURRENT_DATE,
  borrow_count INT NOT NULL DEFAULT 0
);

ALTER TABLE books ADD COLUMN IF NOT EXISTS publisher TEXT;
ALTER TABLE books ADD COLUMN IF NOT EXISTS isbn TEXT;

CREATE TABLE IF NOT EXISTS borrows (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  book_id TEXT REFERENCES books(id) ON DELETE CASCADE,
  user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  roll_number TEXT NOT NULL,
  student_name TEXT,
  status TEXT NOT NULL DEFAULT 'issued' CHECK (status IN ('reserved', 'issued', 'returned')),
  issued_at DATE DEFAULT CURRENT_DATE,
  due_at DATE DEFAULT (CURRENT_DATE + INTERVAL '14 days'),
  returned_at DATE
);

CREATE TABLE IF NOT EXISTS alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  book_id TEXT REFERENCES books(id) ON DELETE CASCADE,
  book_title TEXT NOT NULL,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  roll_number TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Waiting' CHECK (status IN ('Waiting', 'Returned')),
  created_at DATE DEFAULT CURRENT_DATE,
  resolved_at DATE
);

CREATE TABLE IF NOT EXISTS saved_books (
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  book_id TEXT REFERENCES books(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (user_id, book_id)
);

CREATE TABLE IF NOT EXISTS unmet_demand (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  query TEXT UNIQUE NOT NULL,
  count INT NOT NULL DEFAULT 1,
  department TEXT DEFAULT 'General',
  last_searched DATE DEFAULT CURRENT_DATE
);

CREATE TABLE IF NOT EXISTS purchase_list (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  topic TEXT UNIQUE NOT NULL,
  demand_count INT NOT NULL DEFAULT 1,
  department TEXT DEFAULT 'General',
  status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Purchased')),
  added_at DATE DEFAULT CURRENT_DATE
);

CREATE INDEX IF NOT EXISTS idx_books_isbn ON books (isbn);
CREATE INDEX IF NOT EXISTS idx_borrows_book_status ON borrows (book_id, status);
CREATE INDEX IF NOT EXISTS idx_borrows_user_status ON borrows (user_id, status);
CREATE INDEX IF NOT EXISTS idx_alerts_book_status ON alerts (book_id, status);

-- --------------------------------------------------------------------------
-- 2. Role Helper & Auth Signup Profile Trigger
-- --------------------------------------------------------------------------

CREATE OR REPLACE FUNCTION is_librarian()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM profiles
    WHERE id = auth.uid()
      AND role = 'librarian'
  );
$$;

CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_role TEXT;
  v_roll TEXT;
  v_name TEXT;
  v_max INT;
BEGIN
  -- Enforce strict Student (2-book cap) on all public signups regardless of metadata;
  -- Librarians promote Lecturer / Librarian privileges explicitly in profiles.
  v_role := 'student';

  v_roll := UPPER(TRIM(COALESCE(
    NULLIF(NEW.raw_user_meta_data->>'roll_number', ''),
    SPLIT_PART(COALESCE(NEW.email, NEW.id::TEXT), '@', 1)
  )));

  v_name := TRIM(COALESCE(
    NULLIF(NEW.raw_user_meta_data->>'full_name', ''),
    v_roll
  ));

  v_max := 2;

  INSERT INTO profiles (id, roll_number, full_name, role, max_books)
  VALUES (NEW.id, v_roll, v_name, v_role, v_max)
  ON CONFLICT (id) DO NOTHING;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION handle_new_user();

-- --------------------------------------------------------------------------
-- 3. Atomic Concurrency-Safe RPC Functions (FOR UPDATE Row Locks)
-- --------------------------------------------------------------------------

CREATE OR REPLACE FUNCTION reserve_book_atomic(p_book_id TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_profile profiles%ROWTYPE;
  v_book books%ROWTYPE;
  v_active_count INT;
  v_borrow_id UUID;
  v_due DATE := (CURRENT_DATE + INTERVAL '1 day')::DATE;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Authentication required';
  END IF;

  SELECT * INTO v_profile FROM profiles WHERE id = v_uid FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'User profile not found';
  END IF;

  IF v_profile.role = 'librarian' THEN
    RAISE EXCEPTION 'Use the Issue and Return desk for staff circulation';
  END IF;

  SELECT * INTO v_book FROM books WHERE id = p_book_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Book not found';
  END IF;

  IF v_book.available_copies <= 0 THEN
    RAISE EXCEPTION 'No copies available — another user may have just claimed the last copy';
  END IF;

  IF EXISTS (
    SELECT 1 FROM borrows
    WHERE user_id = v_uid
      AND book_id = p_book_id
      AND status IN ('reserved', 'issued')
  ) THEN
    RAISE EXCEPTION 'You already have an active hold or issued copy of this book';
  END IF;

  SELECT COUNT(*) INTO v_active_count
  FROM borrows
  WHERE user_id = v_uid
    AND status IN ('reserved', 'issued');

  IF v_active_count >= v_profile.max_books THEN
    RAISE EXCEPTION 'Borrowing limit reached (% books max for %)', v_profile.max_books, v_profile.role;
  END IF;

  UPDATE books
  SET available_copies = available_copies - 1
  WHERE id = p_book_id;

  INSERT INTO borrows (book_id, user_id, roll_number, student_name, status, issued_at, due_at)
  VALUES (p_book_id, v_uid, v_profile.roll_number, v_profile.full_name, 'reserved', CURRENT_DATE, v_due)
  RETURNING id INTO v_borrow_id;

  RETURN jsonb_build_object(
    'ok', TRUE,
    'borrow_id', v_borrow_id,
    'book_id', p_book_id,
    'available_copies', v_book.available_copies - 1,
    'due_at', v_due
  );
END;
$$;

CREATE OR REPLACE FUNCTION issue_book_atomic(
  p_book_id TEXT,
  p_roll_number TEXT,
  p_student_name TEXT DEFAULT NULL
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_roll TEXT := UPPER(TRIM(COALESCE(p_roll_number, '')));
  v_book books%ROWTYPE;
  v_target_profile profiles%ROWTYPE;
  v_hold borrows%ROWTYPE;
  v_due DATE := (CURRENT_DATE + INTERVAL '14 days')::DATE;
  v_new_avail INT;
  v_converted BOOLEAN := FALSE;
BEGIN
  IF NOT is_librarian() THEN
    RAISE EXCEPTION 'Librarian role required';
  END IF;

  IF v_roll = '' THEN
    RAISE EXCEPTION 'Roll number or Faculty ID is required';
  END IF;

  SELECT * INTO v_book FROM books WHERE id = p_book_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Book not found';
  END IF;

  SELECT * INTO v_target_profile
  FROM profiles
  WHERE UPPER(roll_number) = v_roll
  LIMIT 1;

  -- Check if there is an existing 24h pickup hold for this Roll/Faculty ID
  SELECT * INTO v_hold
  FROM borrows
  WHERE book_id = p_book_id
    AND UPPER(roll_number) = v_roll
    AND status = 'reserved'
  ORDER BY issued_at ASC
  LIMIT 1
  FOR UPDATE;

  IF FOUND THEN
    UPDATE borrows
    SET status = 'issued',
        issued_at = CURRENT_DATE,
        due_at = v_due,
        user_id = COALESCE(user_id, v_target_profile.id),
        student_name = COALESCE(NULLIF(TRIM(p_student_name), ''), student_name, v_target_profile.full_name)
    WHERE id = v_hold.id;

    UPDATE books
    SET borrow_count = borrow_count + 1
    WHERE id = p_book_id;

    v_new_avail := v_book.available_copies;
    v_converted := TRUE;
  ELSE
    IF v_book.available_copies <= 0 THEN
      RAISE EXCEPTION 'No available copies left to issue';
    END IF;

    UPDATE books
    SET available_copies = available_copies - 1,
        borrow_count = borrow_count + 1
    WHERE id = p_book_id;

    INSERT INTO borrows (book_id, user_id, roll_number, student_name, status, issued_at, due_at)
    VALUES (
      p_book_id,
      v_target_profile.id,
      v_roll,
      COALESCE(NULLIF(TRIM(p_student_name), ''), v_target_profile.full_name),
      'issued',
      CURRENT_DATE,
      v_due
    );

    v_new_avail := v_book.available_copies - 1;
  END IF;

  RETURN jsonb_build_object(
    'ok', TRUE,
    'book_id', p_book_id,
    'available_copies', v_new_avail,
    'borrow_count', v_book.borrow_count + 1,
    'converted_from_hold', v_converted
  );
END;
$$;

CREATE OR REPLACE FUNCTION return_book_atomic(
  p_book_id TEXT,
  p_roll_number TEXT DEFAULT NULL
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_roll TEXT := UPPER(TRIM(COALESCE(p_roll_number, '')));
  v_book books%ROWTYPE;
  v_borrow borrows%ROWTYPE;
  v_new_avail INT;
  v_triggered INT := 0;
BEGIN
  IF NOT is_librarian() THEN
    RAISE EXCEPTION 'Librarian role required';
  END IF;

  SELECT * INTO v_book FROM books WHERE id = p_book_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Book not found';
  END IF;

  SELECT * INTO v_borrow
  FROM borrows
  WHERE book_id = p_book_id
    AND status IN ('issued', 'reserved')
    AND (v_roll = '' OR UPPER(roll_number) = v_roll)
  ORDER BY issued_at ASC
  LIMIT 1
  FOR UPDATE;

  IF FOUND THEN
    UPDATE borrows
    SET status = 'returned',
        returned_at = CURRENT_DATE
    WHERE id = v_borrow.id;
  END IF;

  v_new_avail := LEAST(v_book.total_copies, v_book.available_copies + 1);
  UPDATE books
  SET available_copies = v_new_avail
  WHERE id = p_book_id;

  UPDATE alerts
  SET status = 'Returned',
      resolved_at = CURRENT_DATE
  WHERE book_id = p_book_id
    AND status = 'Waiting';

  GET DIAGNOSTICS v_triggered = ROW_COUNT;

  RETURN jsonb_build_object(
    'ok', TRUE,
    'book_id', p_book_id,
    'available_copies', v_new_avail,
    'triggered_alerts', v_triggered
  );
END;
$$;

CREATE OR REPLACE FUNCTION log_unmet_demand(
  p_query TEXT,
  p_department TEXT DEFAULT 'General'
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_clean TEXT := TRIM(COALESCE(p_query, ''));
  v_lower TEXT := LOWER(v_clean);
BEGIN
  IF auth.uid() IS NULL OR CHAR_LENGTH(v_clean) < 4 THEN
    RETURN;
  END IF;

  IF v_lower IN ('hello', 'hi', 'hey', 'heyy', 'hiii', 'test', 'testing', 'asdf', 'qwerty', 'qwert', 'zxcv', 'abcd', 'none', 'null', 'okay', 'bye') THEN
    RETURN;
  END IF;

  IF v_lower ~* '^(where|which|how|what|who|when|is\s|are\s|can\s|do\s|does\s)' OR RIGHT(v_lower, 1) = '?' THEN
    RETURN;
  END IF;

  IF REGEXP_REPLACE(v_lower, '\s+', '', 'g') ~* '^(.)\1+$' OR v_lower !~* '[aeiouy]' THEN
    RETURN;
  END IF;

  INSERT INTO unmet_demand (query, count, department, last_searched)
  VALUES (v_clean, 1, COALESCE(NULLIF(TRIM(p_department), ''), 'General'), CURRENT_DATE)
  ON CONFLICT (query) DO UPDATE
  SET count = unmet_demand.count + 1,
      last_searched = CURRENT_DATE;
END;
$$;

GRANT EXECUTE ON FUNCTION reserve_book_atomic(TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION issue_book_atomic(TEXT, TEXT, TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION return_book_atomic(TEXT, TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION log_unmet_demand(TEXT, TEXT) TO authenticated;

-- --------------------------------------------------------------------------
-- 4. Row-Level Security (RLS)
-- --------------------------------------------------------------------------

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE books ENABLE ROW LEVEL SECURITY;
ALTER TABLE borrows ENABLE ROW LEVEL SECURITY;
ALTER TABLE alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_books ENABLE ROW LEVEL SECURITY;
ALTER TABLE unmet_demand ENABLE ROW LEVEL SECURITY;
ALTER TABLE purchase_list ENABLE ROW LEVEL SECURITY;

-- profiles
DROP POLICY IF EXISTS "profiles_select_own_or_librarian" ON profiles;
CREATE POLICY "profiles_select_own_or_librarian" ON profiles
  FOR SELECT TO authenticated
  USING (auth.uid() = id OR is_librarian());

DROP POLICY IF EXISTS "profiles_insert_own" ON profiles;
CREATE POLICY "profiles_insert_own" ON profiles
  FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = id AND role = 'student' AND max_books = 2);

DROP POLICY IF EXISTS "profiles_update_librarian" ON profiles;
CREATE POLICY "profiles_update_librarian" ON profiles
  FOR UPDATE TO authenticated
  USING (is_librarian())
  WITH CHECK (is_librarian());

-- books
DROP POLICY IF EXISTS "books_select_authenticated" ON books;
CREATE POLICY "books_select_authenticated" ON books
  FOR SELECT TO authenticated
  USING (TRUE);

DROP POLICY IF EXISTS "books_insert_librarian" ON books;
CREATE POLICY "books_insert_librarian" ON books
  FOR INSERT TO authenticated
  WITH CHECK (is_librarian());

DROP POLICY IF EXISTS "books_update_librarian" ON books;
CREATE POLICY "books_update_librarian" ON books
  FOR UPDATE TO authenticated
  USING (is_librarian())
  WITH CHECK (is_librarian());

DROP POLICY IF EXISTS "books_delete_librarian" ON books;
CREATE POLICY "books_delete_librarian" ON books
  FOR DELETE TO authenticated
  USING (is_librarian());

-- borrows
DROP POLICY IF EXISTS "borrows_select_own_or_librarian" ON borrows;
CREATE POLICY "borrows_select_own_or_librarian" ON borrows
  FOR SELECT TO authenticated
  USING (auth.uid() = user_id OR is_librarian());

DROP POLICY IF EXISTS "borrows_librarian_manage" ON borrows;
CREATE POLICY "borrows_librarian_manage" ON borrows
  FOR ALL TO authenticated
  USING (is_librarian())
  WITH CHECK (is_librarian());

-- alerts
DROP POLICY IF EXISTS "alerts_select_own_or_librarian" ON alerts;
CREATE POLICY "alerts_select_own_or_librarian" ON alerts
  FOR SELECT TO authenticated
  USING (auth.uid() = user_id OR is_librarian());

DROP POLICY IF EXISTS "alerts_insert_own" ON alerts;
CREATE POLICY "alerts_insert_own" ON alerts
  FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "alerts_delete_own_or_librarian" ON alerts;
CREATE POLICY "alerts_delete_own_or_librarian" ON alerts
  FOR DELETE TO authenticated
  USING (auth.uid() = user_id OR is_librarian());

DROP POLICY IF EXISTS "alerts_update_librarian" ON alerts;
CREATE POLICY "alerts_update_librarian" ON alerts
  FOR UPDATE TO authenticated
  USING (is_librarian())
  WITH CHECK (is_librarian());

-- saved_books
DROP POLICY IF EXISTS "saved_books_own_all" ON saved_books;
CREATE POLICY "saved_books_own_all" ON saved_books
  FOR ALL TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- unmet_demand
DROP POLICY IF EXISTS "unmet_demand_select_authenticated" ON unmet_demand;
CREATE POLICY "unmet_demand_select_authenticated" ON unmet_demand
  FOR SELECT TO authenticated
  USING (TRUE);

DROP POLICY IF EXISTS "unmet_demand_insert_authenticated" ON unmet_demand;
CREATE POLICY "unmet_demand_insert_authenticated" ON unmet_demand
  FOR INSERT TO authenticated
  WITH CHECK (TRUE);

DROP POLICY IF EXISTS "unmet_demand_update_librarian" ON unmet_demand;
DROP POLICY IF EXISTS "unmet_demand_manage_librarian" ON unmet_demand;
CREATE POLICY "unmet_demand_update_librarian" ON unmet_demand
  FOR UPDATE TO authenticated
  USING (is_librarian())
  WITH CHECK (is_librarian());

DROP POLICY IF EXISTS "unmet_demand_delete_librarian" ON unmet_demand;
CREATE POLICY "unmet_demand_delete_librarian" ON unmet_demand
  FOR DELETE TO authenticated
  USING (is_librarian());

-- purchase_list
DROP POLICY IF EXISTS "purchase_list_librarian_all" ON purchase_list;
CREATE POLICY "purchase_list_librarian_all" ON purchase_list
  FOR ALL TO authenticated
  USING (is_librarian())
  WITH CHECK (is_librarian());

-- --------------------------------------------------------------------------
-- 5. Enable Supabase Realtime Publication
-- --------------------------------------------------------------------------

DO $$
BEGIN
  ALTER PUBLICATION supabase_realtime ADD TABLE books, borrows, alerts, purchase_list, unmet_demand;
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

-- --------------------------------------------------------------------------
-- 6. Librarian Account Provisioning Example (run after creating librarian in Auth)
-- UPDATE profiles SET role = 'librarian', max_books = 20 WHERE roll_number = 'LIB-104';
-- --------------------------------------------------------------------------

-- --------------------------------------------------------------------------
-- 7. Seed Data: All 64 Central Library Books (bk-001 through bk-064)
-- --------------------------------------------------------------------------
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-001', 'Database System Concepts', 'Abraham Silberschatz, Henry F. Korth, S. Sudarshan', 'CSE', 'DBMS', 'Core', ARRAY['dbms', 'sql', 'normalization', 'transactions', 'exam prep', 'jntuk', 'relational'], 'Standard textbook covering ER modeling, relational algebra, SQL, normalization, indexing, concurrency control, and recovery.', '3', 'S2', 12, 5, (CURRENT_DATE - INTERVAL '90 days')::DATE, 84) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-002', 'Fundamentals of Database Systems', 'Ramez Elmasri, Shamkant B. Navathe', 'CSE', 'DBMS', 'Reference', ARRAY['dbms', 'sql', 'er diagram', 'b+ tree', 'exam prep', 'jntuk'], 'Comprehensive reference for relational database design, functional dependencies, query optimization, and transaction processing.', '3', 'S2', 8, 3, (CURRENT_DATE - INTERVAL '110 days')::DATE, 62) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-003', 'Database Management Systems (Exam Focus)', 'Raghu Ramakrishnan, Johannes Gehrke', 'CSE', 'DBMS', 'Intermediate', ARRAY['dbms', 'exam prep', 'indexing', 'acid', 'sql'], 'Clear worked examples of SQL queries, B+ trees, hashing, and serializability suited for rapid semester exam revision.', '3', 'S3', 6, 0, (CURRENT_DATE - INTERVAL '75 days')::DATE, 79) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-004', 'Introduction to Algorithms', 'Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest', 'CSE', 'Algorithms', 'Reference', ARRAY['algorithms', 'dsa', 'dynamic programming', 'graphs', 'clrs', 'gate'], 'Rigorous coverage of sorting, amortized analysis, graph algorithms, greedy methods, and NP-completeness.', '4-A', 'S1', 10, 4, (CURRENT_DATE - INTERVAL '120 days')::DATE, 91) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-005', 'Data Structures and Algorithm Analysis in C', 'Mark Allen Weiss', 'CSE', 'Data Structures', 'Core', ARRAY['dsa', 'trees', 'graphs', 'c', 'jntuk', 'beginners'], 'Practical introduction to linked lists, stacks, queues, AVL trees, heaps, and graph traversal in C.', '4-A', 'S2', 14, 6, (CURRENT_DATE - INTERVAL '95 days')::DATE, 73) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-006', 'Operating System Concepts', 'Abraham Silberschatz, Peter B. Galvin, Greg Gagne', 'CSE', 'Operating Systems', 'Core', ARRAY['os', 'scheduling', 'deadlocks', 'virtual memory', 'jntuk', 'gate'], 'Core operating systems guide covering process synchronization, CPU scheduling, paging, and file systems.', '4-A', 'S3', 11, 2, (CURRENT_DATE - INTERVAL '100 days')::DATE, 88) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-007', 'Computer Networks', 'Andrew S. Tanenbaum, David J. Wetherall', 'CSE', 'Computer Networks', 'Core', ARRAY['cn', 'tcp ip', 'routing', 'osi', 'jntuk'], 'Layer-by-layer treatment of physical, data link, network, transport, and application protocols.', '4-B', 'S1', 9, 4, (CURRENT_DATE - INTERVAL '85 days')::DATE, 64) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-008', 'Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow', 'Aurelien Geron', 'CSE', 'Machine Learning', 'Intermediate', ARRAY['machine learning', 'ml', 'ai', 'python', 'neural networks', 'deep learning'], 'End-to-end applied machine learning and deep neural networks using scikit-learn and TensorFlow.', '3', 'S1', 6, 0, (CURRENT_DATE - INTERVAL '6 days')::DATE, 95) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-009', 'Pattern Recognition and Machine Learning', 'Christopher M. Bishop', 'CSE', 'Machine Learning', 'Advanced', ARRAY['machine learning', 'ml', 'ai', 'bayesian', 'probability'], 'Foundational statistical and probabilistic view of classification, regression, graphical models, and EM.', '3', 'S1', 5, 2, (CURRENT_DATE - INTERVAL '60 days')::DATE, 41) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-010', 'Artificial Intelligence: A Modern Approach', 'Stuart Russell, Peter Norvig', 'CSE', 'Artificial Intelligence', 'Core', ARRAY['ai', 'search', 'logic', 'planning', 'jntuk', 'cse ai ml'], 'Definitive AI textbook on informed search, constraint satisfaction, knowledge representation, and reinforcement learning.', '3', 'S1', 9, 3, (CURRENT_DATE - INTERVAL '70 days')::DATE, 67) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-011', 'Python Crash Course', 'Eric Matthes', 'CSE', 'Python Programming', 'Beginner', ARRAY['python', 'beginners', 'coding', 'intro', 'projects'], 'Fast-paced hands-on guide to Python fundamentals, functions, classes, and practical starter projects.', '4-B', 'S2', 10, 7, (CURRENT_DATE - INTERVAL '4 days')::DATE, 53) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-012', 'Automate the Boring Stuff with Python', 'Al Sweigart', 'CSE', 'Python Programming', 'Beginner', ARRAY['python', 'beginners', 'scripting', 'automation'], 'Beginner-friendly Python programming focusing on files, regex, spreadsheets, and everyday automation tasks.', '4-B', 'S2', 7, 4, (CURRENT_DATE - INTERVAL '40 days')::DATE, 47) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-013', 'Compilers: Principles, Techniques, and Tools', 'Alfred V. Aho, Monica S. Lam, Ravi Sethi, Jeffrey D. Ullman', 'CSE', 'Compiler Design', 'Core', ARRAY['compilers', 'parsing', 'll lr', 'lexical analysis', 'jntuk'], 'The classic Dragon Book covering lexical analysis, syntax-directed translation, type checking, and code generation.', '4-A', 'S4', 8, 5, (CURRENT_DATE - INTERVAL '130 days')::DATE, 38) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-014', 'Software Engineering: A Practitioner''s Approach', 'Roger S. Pressman, Bruce R. Maxim', 'CSE', 'Software Engineering', 'Core', ARRAY['software engineering', 'sdlc', 'agile', 'testing', 'jntuk'], 'Agile process models, requirements engineering, architectural design, and software testing strategies.', '4-B', 'S3', 10, 6, (CURRENT_DATE - INTERVAL '90 days')::DATE, 49) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-015', 'Computer Organization and Architecture', 'William Stallings', 'CSE', 'Computer Architecture', 'Core', ARRAY['coa', 'pipelining', 'cache', 'assembly', 'jntuk'], 'Detailed coverage of processor organization, instruction pipelining, cache memory, and I/O architecture.', '4-A', 'S4', 9, 3, (CURRENT_DATE - INTERVAL '80 days')::DATE, 44) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-016', 'Deep Learning Illustrated', 'Jon Krohn, Grant Beyleveld, Aglae Bassens', 'CSE', 'Deep Learning', 'Intermediate', ARRAY['deep learning', 'cnn', 'rnn', 'transformers', 'ai', 'ml'], 'Visual intuition and PyTorch/Keras walkthroughs of convolutional nets, sequence models, and generative architectures.', '3', 'S4', 4, 4, (CURRENT_DATE - INTERVAL '2 days')::DATE, 19) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-017', 'Microelectronic Circuits', 'Adel S. Sedra, Kenneth C. Smith', 'ECE', 'Analog Circuits', 'Core', ARRAY['analog', 'mosfet', 'bjt', 'opamp', 'ece', 'jntuk'], 'Industry-standard text on diode circuits, MOSFETs, BJTs, differential amplifiers, and frequency response.', '2', 'S1', 12, 5, (CURRENT_DATE - INTERVAL '100 days')::DATE, 71) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-018', 'Signals and Systems', 'Alan V. Oppenheim, Alan S. Willsky', 'ECE', 'Signals and Systems', 'Core', ARRAY['signals', 'fourier', 'laplace', 'z transform', 'ece', 'jntuk', 'gate'], 'Continuous and discrete-time LTI systems, Fourier analysis, Laplace transforms, and sampling theory.', '2', 'S2', 10, 0, (CURRENT_DATE - INTERVAL '95 days')::DATE, 76) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-019', 'Digital Design', 'M. Morris Mano, Michael D. Ciletti', 'ECE', 'Digital Logic', 'Core', ARRAY['digital', 'verilog', 'kmap', 'flip flops', 'ece', 'cse', 'jntuk'], 'Boolean algebra, combinational and sequential logic design, FSMs, and introductory Verilog HDL.', '2', 'S1', 15, 8, (CURRENT_DATE - INTERVAL '115 days')::DATE, 68) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-020', 'Modern Digital and Analog Communication Systems', 'B. P. Lathi, Zhi Ding', 'ECE', 'Communication Systems', 'Core', ARRAY['communication', 'am fm', 'pcm', 'modulation', 'ece', 'jntuk'], 'Clear engineering treatment of amplitude/angle modulation, random processes, PCM, and digital modulation.', '2', 'S3', 8, 3, (CURRENT_DATE - INTERVAL '88 days')::DATE, 51) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-021', 'CMOS VLSI Design: A Circuits and Systems Perspective', 'Neil H. E. Weste, David Money Harris', 'ECE', 'VLSI Design', 'Advanced', ARRAY['vlsi', 'cmos', 'rtl', 'timing', 'ece', 'jntuk'], 'Transistor sizing, logical effort, datapath subsystems, memory arrays, and physical verification.', '2', 'S4', 7, 2, (CURRENT_DATE - INTERVAL '62 days')::DATE, 43) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-022', 'Digital Signal Processing: Principles, Algorithms, and Applications', 'John G. Proakis, Dimitris G. Manolakis', 'ECE', 'DSP', 'Core', ARRAY['dsp', 'fft', 'fir', 'iir', 'filters', 'ece', 'jntuk'], 'DFT, FFT algorithms, IIR/FIR digital filter design, and multirate signal processing.', '2', 'S2', 9, 4, (CURRENT_DATE - INTERVAL '78 days')::DATE, 54) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-023', 'The 8051 Microcontroller and Embedded Systems', 'Muhammad Ali Mazidi, Janice Gillispie Mazidi', 'ECE', 'Embedded Systems', 'Core', ARRAY['8051', 'microcontroller', 'embedded', 'assembly', 'ece', 'jntuk'], 'Step-by-step architecture, assembly/C programming, timers, interrupts, and hardware interfacing.', '2', 'S3', 10, 5, (CURRENT_DATE - INTERVAL '90 days')::DATE, 59) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-024', 'Principles of Electromagnetics', 'Matthew N. O. Sadiku', 'ECE', 'Electromagnetics', 'Core', ARRAY['emf', 'maxwell', 'waveguides', 'transmission lines', 'ece', 'jntuk'], 'Vector calculus, electrostatics, magnetostatics, Maxwell equations, and transmission line theory.', '2', 'S4', 8, 4, (CURRENT_DATE - INTERVAL '105 days')::DATE, 36) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-025', 'Integrated Electronics', 'Jacob Millman, Christos C. Halkias', 'ECE', 'Electronic Devices', 'Reference', ARRAY['edc', 'semiconductors', 'bjt', 'amplifiers', 'ece', 'jntuk'], 'Classic foundational treatment of semiconductor physics, junction diodes, amplifiers, and feedback.', '2', 'S1', 9, 6, (CURRENT_DATE - INTERVAL '140 days')::DATE, 42) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-026', 'Embedded Systems Architecture with ARM Cortex-M', 'Daniele Lacamera', 'ECE', 'Embedded Systems', 'Intermediate', ARRAY['arm', 'rtos', 'firmware', 'embedded', 'iot'], 'Modern bare-metal and RTOS firmware design for ARM Cortex-M microcontrollers.', '2', 'S4', 4, 4, (CURRENT_DATE - INTERVAL '3 days')::DATE, 14) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-027', 'Antennas and Wave Propagation', 'K. D. Prasad', 'ECE', 'Antennas', 'Core', ARRAY['antennas', 'radiation', 'uhf', 'wave propagation', 'ece', 'jntuk'], 'Antenna arrays, radiation patterns, dipole design, and ground/ionospheric propagation.', '2', 'S4', 6, 3, (CURRENT_DATE - INTERVAL '82 days')::DATE, 28) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-028', 'Power System Analysis', 'Hadi Saadat', 'EEE', 'Power Systems', 'Core', ARRAY['power systems', 'load flow', 'fault analysis', 'stability', 'eee', 'jntuk'], 'Load flow studies, symmetrical components, fault analysis, economic dispatch, and transient stability.', '1', 'S1', 10, 4, (CURRENT_DATE - INTERVAL '98 days')::DATE, 61) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-029', 'Control Systems Engineering', 'I. J. Nagrath, M. Gopal', 'EEE', 'Control Systems', 'Core', ARRAY['control systems', 'bode', 'nyquist', 'root locus', 'eee', 'ece', 'jntuk'], 'Transfer functions, time-domain response, Routh stability, root locus, Bode/Nyquist plots, and state space.', '1', 'S2', 12, 5, (CURRENT_DATE - INTERVAL '112 days')::DATE, 74) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-030', 'Electric Machinery', 'A. E. Fitzgerald, Charles Kingsley, Stephen D. Umans', 'EEE', 'Electrical Machines', 'Core', ARRAY['transformers', 'induction motor', 'synchronous', 'dc machines', 'eee', 'jntuk'], 'Magnetic circuits, transformers, synchronous generators, and polyphase induction machine dynamics.', '1', 'S1', 9, 3, (CURRENT_DATE - INTERVAL '104 days')::DATE, 55) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-031', 'Power Electronics: Circuits, Devices and Applications', 'Muhammad H. Rashid', 'EEE', 'Power Electronics', 'Core', ARRAY['power electronics', 'inverters', 'choppers', 'thyristors', 'eee', 'jntuk'], 'Controlled rectifiers, DC-DC converters, PWM inverters, and resonant switching circuits.', '1', 'S3', 8, 0, (CURRENT_DATE - INTERVAL '76 days')::DATE, 69) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-032', 'Engineering Circuit Analysis', 'William H. Hayt, Jack E. Kemmerly, Steven M. Durbin', 'EEE', 'Network Theory', 'Beginner', ARRAY['circuits', 'kvl', 'kcl', 'thevenin', 'ac analysis', 'eee', 'ece'], 'Foundational DC and AC circuit theorems, nodal/mesh analysis, resonance, and two-port networks.', '1', 'S2', 14, 7, (CURRENT_DATE - INTERVAL '130 days')::DATE, 58) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-033', 'Electrical Power Systems', 'C. L. Wadhwa', 'EEE', 'Power Systems', 'Reference', ARRAY['transmission', 'distribution', 'cables', 'substations', 'eee', 'jntuk'], 'Transmission line parameters, corona, sag-tension calculations, and underground distribution.', '1', 'S1', 7, 4, (CURRENT_DATE - INTERVAL '90 days')::DATE, 37) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-034', 'Electrical and Electronic Measurements and Instrumentation', 'A. K. Sawhney', 'EEE', 'Measurements', 'Core', ARRAY['bridges', 'wattmeter', 'transducers', 'cro', 'eee', 'jntuk'], 'AC/DC bridges, instrument transformers, energy meters, oscilloscopes, and electronic transducers.', '1', 'S3', 9, 6, (CURRENT_DATE - INTERVAL '84 days')::DATE, 41) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-035', 'Switchgear and Protection', 'Sunil S. Rao', 'EEE', 'Protection', 'Core', ARRAY['relays', 'circuit breakers', 'protection', 'eee', 'jntuk'], 'Protective relaying schemes, distance relays, SF6/vacuum circuit breakers, and busbar protection.', '1', 'S4', 6, 3, (CURRENT_DATE - INTERVAL '68 days')::DATE, 33) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-036', 'Modern Control Engineering', 'Katsuhiko Ogata', 'EEE', 'Control Systems', 'Reference', ARRAY['pid', 'state space', 'control', 'eee', 'gate'], 'Deep reference on PID tuning, state-space controllability, observability, and optimal control.', '1', 'S2', 5, 2, (CURRENT_DATE - INTERVAL '125 days')::DATE, 46) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-037', 'Smart Grid Fundamentals and Microgrids', 'James Momoh', 'EEE', 'Smart Grids', 'Intermediate', ARRAY['smart grid', 'microgrid', 'renewable', 'pmu', 'eee'], 'Grid automation, renewable integration, wide-area monitoring, and distributed storage systems.', '1', 'S4', 4, 4, (CURRENT_DATE - INTERVAL '5 days')::DATE, 16) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-038', 'Engineering Thermodynamics', 'P. K. Nag', 'MECH', 'Thermodynamics', 'Core', ARRAY['thermodynamics', 'entropy', 'rankine', 'otto', 'mech', 'jntuk', 'gate'], 'First and second laws, entropy, availability, pure substances, and vapor/gas power cycles.', '5-A', 'S1', 14, 6, (CURRENT_DATE - INTERVAL '110 days')::DATE, 78) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-039', 'A Textbook of Fluid Mechanics and Hydraulic Machines', 'R. K. Bansal', 'MECH', 'Fluid Mechanics', 'Core', ARRAY['fluid mechanics', 'bernoulli', 'turbines', 'pumps', 'mech', 'civil', 'jntuk'], 'Fluid statics, kinematics, boundary layers, pipe flow, centrifugal pumps, and hydraulic turbines.', '5-A', 'S2', 15, 5, (CURRENT_DATE - INTERVAL '118 days')::DATE, 72) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-040', 'Strength of Materials', 'S. S. Rattan', 'MECH', 'Strength of Materials', 'Core', ARRAY['som', 'bending moment', 'torsion', 'mohr circle', 'mech', 'jntuk'], 'Stress-strain relations, shear force and bending moment diagrams, torsion, and columns.', '5-A', 'S1', 11, 4, (CURRENT_DATE - INTERVAL '95 days')::DATE, 63) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-041', 'Theory of Machines', 'S. S. Rattan', 'MECH', 'Kinematics & Dynamics', 'Core', ARRAY['tom', 'gears', 'cams', 'flywheel', 'governors', 'mech', 'jntuk'], 'Planar mechanisms, velocity/acceleration diagrams, cams, gear trains, balancing, and vibrations.', '5-A', 'S3', 10, 5, (CURRENT_DATE - INTERVAL '87 days')::DATE, 52) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-042', 'Design of Machine Elements', 'V. B. Bhandari', 'MECH', 'Machine Design', 'Core', ARRAY['machine design', 'shafts', 'bearings', 'springs', 'fatigue', 'mech', 'jntuk'], 'Failure theories, fatigue design, bolted/welded joints, shafts, gears, and rolling bearings.', '5-A', 'S3', 9, 0, (CURRENT_DATE - INTERVAL '72 days')::DATE, 66) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-043', 'Heat and Mass Transfer', 'J. P. Holman', 'MECH', 'Heat Transfer', 'Core', ARRAY['conduction', 'convection', 'radiation', 'heat exchangers', 'mech', 'jntuk'], 'Steady and transient conduction, forced/free convection correlations, radiation, and LMTD/NTU design.', '5-A', 'S2', 8, 3, (CURRENT_DATE - INTERVAL '92 days')::DATE, 48) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-044', 'Manufacturing Engineering and Technology', 'Serope Kalpakjian, Steven R. Schmid', 'MECH', 'Manufacturing', 'Reference', ARRAY['casting', 'welding', 'machining', 'cnc', 'mech', 'jntuk'], 'Comprehensive reference on metal casting, forming, machining processes, and additive manufacturing.', '5-A', 'S4', 7, 4, (CURRENT_DATE - INTERVAL '102 days')::DATE, 39) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-045', 'Mastering CAD/CAM', 'Ibrahim Zeid', 'MECH', 'CAD/CAM', 'Intermediate', ARRAY['cad', 'cam', 'bezier', 'cnc', 'solid modeling', 'mech', 'jntuk'], 'Geometric curves, B-rep solid modeling, finite element pre-processing, and NC part programming.', '5-A', 'S4', 6, 3, (CURRENT_DATE - INTERVAL '64 days')::DATE, 31) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-046', 'Internal Combustion Engines', 'V. Ganesan', 'MECH', 'Thermal Engineering', 'Core', ARRAY['ic engines', 'combustion', 'si ci', 'emissions', 'mech', 'jntuk'], 'Air-standard cycles, carburetion, fuel injection, knocking, turbocharging, and engine testing.', '5-A', 'S2', 8, 5, (CURRENT_DATE - INTERVAL '81 days')::DATE, 35) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-047', 'Additive Manufacturing and 3D Printing for Engineers', 'Ian Gibson, David Rosen, Brent Stucker', 'MECH', 'Additive Manufacturing', 'Intermediate', ARRAY['3d printing', 'additive', 'fdm', 'sls', 'rapid prototyping', 'mech'], 'Vat photopolymerization, powder bed fusion, extrusion AM, and design for additive manufacturing.', '5-A', 'S4', 4, 4, (CURRENT_DATE - INTERVAL '1 days')::DATE, 11) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-048', 'Basic Structural Analysis', 'C. S. Reddy', 'CIVIL', 'Structural Analysis', 'Core', ARRAY['structures', 'trusses', 'slope deflection', 'moment distribution', 'civil', 'jntuk'], 'Determinate and indeterminate trusses, arches, influence lines, and matrix stiffness analysis.', '5-B', 'S1', 10, 4, (CURRENT_DATE - INTERVAL '99 days')::DATE, 57) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-049', 'Limit State Design of Reinforced Concrete', 'P. C. Varghese', 'CIVIL', 'Concrete Design', 'Core', ARRAY['rcc', 'is 456', 'beams', 'slabs', 'columns', 'civil', 'jntuk'], 'IS 456 limit state methodology for beams, one-way/two-way slabs, columns, and isolated footings.', '5-B', 'S1', 11, 5, (CURRENT_DATE - INTERVAL '108 days')::DATE, 60) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-050', 'Soil Mechanics and Foundations', 'B. C. Punmia, Ashok Kumar Jain', 'CIVIL', 'Geotechnical Engineering', 'Core', ARRAY['geotech', 'soil', 'consolidation', 'bearing capacity', 'civil', 'jntuk'], 'Index properties, permeability, seepage, consolidation, shear strength, and shallow/deep foundations.', '5-B', 'S2', 12, 6, (CURRENT_DATE - INTERVAL '114 days')::DATE, 64) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-051', 'Surveying Vol. 1 & 2', 'B. C. Punmia, Ashok Kumar Jain', 'CIVIL', 'Surveying', 'Core', ARRAY['surveying', 'theodolite', 'total station', 'leveling', 'civil', 'jntuk'], 'Chain/compass surveying, leveling, contouring, tachometer, curves, and EDM/Total Station methods.', '5-B', 'S3', 10, 7, (CURRENT_DATE - INTERVAL '122 days')::DATE, 45) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-052', 'Water Supply and Sanitary Engineering', 'S. K. Garg', 'CIVIL', 'Environmental Engineering', 'Core', ARRAY['environmental', 'water treatment', 'sewage', 'bod', 'civil', 'jntuk'], 'Water demand forecasting, coagulation, filtration, distribution networks, and wastewater treatment.', '5-B', 'S3', 8, 3, (CURRENT_DATE - INTERVAL '89 days')::DATE, 38) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-053', 'Highway Engineering', 'S. K. Khanna, C. E. G. Justo', 'CIVIL', 'Transportation Engineering', 'Core', ARRAY['highway', 'pavements', 'traffic', 'irc', 'civil', 'jntuk'], 'Geometric design of highways, traffic studies, bitumen/concrete pavement design, and maintenance.', '5-B', 'S4', 9, 0, (CURRENT_DATE - INTERVAL '74 days')::DATE, 51) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-054', 'Design of Steel Structures', 'N. Subramanian', 'CIVIL', 'Steel Structures', 'Core', ARRAY['steel', 'is 800', 'connections', 'girders', 'civil', 'jntuk'], 'IS 800 limit state design of tension/compression members, bolted/welded connections, and plate girders.', '5-B', 'S2', 7, 4, (CURRENT_DATE - INTERVAL '70 days')::DATE, 34) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-055', 'Concrete Technology: Theory and Practice', 'M. S. Shetty', 'CIVIL', 'Concrete Technology', 'Reference', ARRAY['concrete', 'mix design', 'admixtures', 'aggregates', 'civil', 'jntuk'], 'Cement hydration, aggregate grading, fresh/hardened concrete testing, and IS 10262 mix proportioning.', '5-B', 'S4', 9, 5, (CURRENT_DATE - INTERVAL '128 days')::DATE, 40) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-056', 'BIM and Digital Construction Workflows', 'Rafael Sacks, Chuck Eastman', 'CIVIL', 'Construction Management', 'Intermediate', ARRAY['bim', 'revit', 'construction', 'scheduling', 'civil'], 'Building Information Modeling coordination, clash detection, 4D scheduling, and quantity takeoffs.', '5-B', 'S4', 4, 4, (CURRENT_DATE - INTERVAL '4 days')::DATE, 15) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-057', 'Higher Engineering Mathematics', 'B. S. Grewal', 'General', 'Engineering Mathematics', 'Core', ARRAY['math', 'calculus', 'linear algebra', 'differential equations', 'jntuk', 'gate'], 'Essential engineering mathematics across calculus, matrices, differential equations, transforms, and probability.', 'REF-1', 'S1', 18, 9, (CURRENT_DATE - INTERVAL '150 days')::DATE, 96) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-058', 'Quantitative Aptitude for Competitive Examinations', 'R. S. Aggarwal', 'General', 'Aptitude & Placements', 'Beginner', ARRAY['aptitude', 'placements', 'reasoning', 'campus', 'gate'], 'Practice problems and shortcuts for arithmetic, algebra, permutations, probability, and data interpretation.', 'REF-1', 'S2', 15, 6, (CURRENT_DATE - INTERVAL '95 days')::DATE, 82) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-059', 'GATE Computer Science & IT: Topic-Wise Solved Papers', 'Made Easy Editorial', 'General', 'GATE Preparation', 'Exam Prep', ARRAY['gate', 'cse', 'it', 'previous papers', 'exam prep', 'competitive'], 'Previous 25 years of GATE CSE & IT questions organized subject-wise with detailed step solutions.', 'REF-1', 'S1', 8, 2, (CURRENT_DATE - INTERVAL '30 days')::DATE, 77) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-060', 'GATE Electronics & Communication Engineering Guide', 'G. K. Publications', 'General', 'GATE Preparation', 'Exam Prep', ARRAY['gate', 'ece', 'previous papers', 'exam prep', 'competitive'], 'Topic summaries, formula sheets, and solved GATE ECE problems across networks, signals, and VLSI.', 'REF-1', 'S2', 6, 3, (CURRENT_DATE - INTERVAL '35 days')::DATE, 53) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-061', 'Cracking the Coding Interview', 'Gayle Laakmann McDowell', 'General', 'Placements & Coding', 'Intermediate', ARRAY['placements', 'dsa', 'coding interview', 'algorithms', 'cse'], '189 technical interview problems covering arrays, trees, graphs, dynamic programming, and system design.', 'REF-1', 'S3', 7, 0, (CURRENT_DATE - INTERVAL '45 days')::DATE, 89) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-062', 'Technical Communication: Principles and Practice', 'Meenakshi Raman, Sangeeta Sharma', 'General', 'Communication Skills', 'Beginner', ARRAY['english', 'report writing', 'presentations', 'jntuk', 'soft skills'], 'Technical report writing, abstracts, resume structure, and oral presentation techniques.', 'REF-1', 'S3', 10, 7, (CURRENT_DATE - INTERVAL '120 days')::DATE, 31) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-063', 'Research Methodology: Methods and Techniques', 'C. R. Kothari, Gaurav Garg', 'General', 'Research Methodology', 'Intermediate', ARRAY['research', 'hypothesis', 'statistics', 'project', 'thesis'], 'Research design, sampling techniques, hypothesis testing, and thesis writing for final-year projects.', 'REF-1', 'S4', 8, 5, (CURRENT_DATE - INTERVAL '65 days')::DATE, 29) ON CONFLICT (id) DO NOTHING;
INSERT INTO books (id, title, author, department, subject, level, tags, description, rack, shelf, total_copies, available_copies, date_added, borrow_count) VALUES ('bk-064', 'Clean Code: A Handbook of Agile Software Craftsmanship', 'Robert C. Martin', 'General', 'Software Craftsmanship', 'Intermediate', ARRAY['clean code', 'refactoring', 'design', 'programming', 'cse'], 'Practical guidelines on readable naming, small functions, error handling, unit tests, and clean architecture.', 'REF-1', 'S4', 5, 5, (CURRENT_DATE - INTERVAL '2 days')::DATE, 24) ON CONFLICT (id) DO NOTHING;


-- Initial Demand Insights & Purchase List Seed
INSERT INTO unmet_demand (query, count, department, last_searched) VALUES
  ('rust systems programming', 9, 'CSE', CURRENT_DATE - INTERVAL '1 days'),
  ('kubernetes container orchestration', 7, 'CSE', CURRENT_DATE - INTERVAL '2 days'),
  ('quantum computing qiskit', 5, 'CSE', CURRENT_DATE - INTERVAL '3 days'),
  ('verilog fpga lab manual', 4, 'ECE', CURRENT_DATE - INTERVAL '4 days')
ON CONFLICT (query) DO NOTHING;

INSERT INTO purchase_list (topic, demand_count, department, status, added_at) VALUES
  ('Programming Rust (2nd Edition)', 9, 'CSE', 'Pending', CURRENT_DATE - INTERVAL '2 days'),
  ('Kubernetes Up & Running', 7, 'CSE', 'Pending', CURRENT_DATE - INTERVAL '3 days')
ON CONFLICT (topic) DO NOTHING;
