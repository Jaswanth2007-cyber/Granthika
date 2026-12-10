#!/usr/bin/env python3
"""
Granthika — 100-User Concurrency & Anti-Spam Security Benchmark
================================================================
Tests:
  1. 100 concurrent simulated student sessions querying the live catalog / search API.
     Reports total requests, success rate, p50 / p95 latency (ms), and error count.
  2. Rapid same-IP burst of 15 signup requests against Supabase Auth (/auth/v1/signup)
     to verify HTTP 429 rate-limiting / Cloudflare Turnstile CAPTCHA rejection.

Requirements:
  pip install httpx

Usage:
  export SUPABASE_URL="https://your-project.supabase.co"
  export SUPABASE_ANON_KEY="your-anon-key"
  python load_test.py

  # Or pass flags directly (optional --site-url for static/app endpoint check):
  python load_test.py --url https://your-project.supabase.co --key YOUR_ANON_KEY
"""

import argparse
import asyncio
import math
import os
import re
import sys
import time
from pathlib import Path
from typing import Dict, List, Optional, Tuple

try:
    import httpx
except ImportError:
    print("Error: 'httpx' is required. Install it with: pip install httpx", file=sys.stderr)
    sys.exit(1)


SEARCH_TERMS = [
    "DBMS",
    "Machine Learning",
    "Operating Systems",
    "Python",
    "Digital",
    "Thermodynamics",
    "Surveying",
    "Networks",
    "Compiler",
    "Control",
]


def load_config_defaults() -> Tuple[str, str]:
    """Read SUPABASE_URL and SUPABASE_ANON_KEY from env or js/config.js fallback."""
    url = os.environ.get("SUPABASE_URL", "").strip()
    key = os.environ.get("SUPABASE_ANON_KEY", "").strip()

    config_path = Path(__file__).resolve().parent / "js" / "config.js"
    if (not url or not key) and config_path.exists():
        text = config_path.read_text(encoding="utf-8", errors="ignore")
        if not url:
            m_url = re.search(r'SUPABASE_URL\s*:\s*["\']([^"\']*)["\']', text)
            if m_url and m_url.group(1).strip():
                url = m_url.group(1).strip()
        if not key:
            m_key = re.search(r'SUPABASE_ANON_KEY\s*:\s*["\']([^"\']*)["\']', text)
            if m_key and m_key.group(1).strip():
                key = m_key.group(1).strip()

    return url.rstrip("/"), key


def percentile(sorted_values: List[float], pct: float) -> float:
    """Compute linear-interpolated percentile (0-100) from sorted latencies."""
    if not sorted_values:
        return 0.0
    if len(sorted_values) == 1:
        return sorted_values[0]
    rank = (pct / 100.0) * (len(sorted_values) - 1)
    lo = math.floor(rank)
    hi = math.ceil(rank)
    frac = rank - lo
    return sorted_values[lo] * (1.0 - frac) + sorted_values[hi] * frac


def build_supabase_headers(anon_key: str, json_content: bool = False) -> Dict[str, str]:
    """Send apikey always; only send Bearer Authorization when anon_key is a JWT (not sb_publishable_)."""
    headers: Dict[str, str] = {
        "apikey": anon_key,
        "Accept": "application/json",
    }
    if not anon_key.startswith("sb_publishable_") and anon_key.count(".") == 2:
        headers["Authorization"] = f"Bearer {anon_key}"
    if json_content:
        headers["Content-Type"] = "application/json"
    return headers


async def simulate_student_session(
    client: httpx.AsyncClient,
    session_idx: int,
    supabase_url: str,
    anon_key: str,
    site_url: Optional[str],
) -> Tuple[List[float], int]:
    """
    Simulate one student loading the catalogue and performing a natural-language search query.
    Returns (latencies_ms, error_count).
    """
    latencies: List[float] = []
    errors = 0
    headers = build_supabase_headers(anon_key)
    term = SEARCH_TERMS[session_idx % len(SEARCH_TERMS)]

    endpoints = [
        (f"{supabase_url}/rest/v1/books?select=id,title,author,department,rack,shelf,available_copies,total_copies&order=borrow_count.desc&limit=64", headers),
        (f"{supabase_url}/rest/v1/books?select=id,title,department,rack,shelf,available_copies&title=ilike.*{term}*&limit=20", headers),
    ]
    if site_url:
        endpoints.insert(0, (f"{site_url.rstrip('/')}/app.html", {}))

    for url, req_headers in endpoints:
        t0 = time.perf_counter()
        try:
            resp = await client.get(url, headers=req_headers)
            elapsed_ms = (time.perf_counter() - t0) * 1000.0
            latencies.append(elapsed_ms)
            if resp.status_code >= 400:
                errors += 1
        except httpx.HTTPError:
            elapsed_ms = (time.perf_counter() - t0) * 1000.0
            latencies.append(elapsed_ms)
            errors += 1

    return latencies, errors


async def run_concurrency_benchmark(
    supabase_url: str,
    anon_key: str,
    site_url: Optional[str],
    concurrency: int = 100,
) -> Dict[str, float]:
    """Launch 100 concurrent simulated student sessions and summarize latencies."""
    limits = httpx.Limits(max_connections=concurrency + 20, max_keepalive_connections=concurrency)
    timeout = httpx.Timeout(20.0)

    print(f"\n[1/2] Launching {concurrency} concurrent student sessions...")
    t_start = time.perf_counter()
    async with httpx.AsyncClient(limits=limits, timeout=timeout) as client:
        tasks = [
            simulate_student_session(client, idx, supabase_url, anon_key, site_url)
            for idx in range(concurrency)
        ]
        results = await asyncio.gather(*tasks)
    wall_seconds = time.perf_counter() - t_start

    all_latencies: List[float] = []
    total_errors = 0
    for lats, errs in results:
        all_latencies.extend(lats)
        total_errors += errs

    all_latencies.sort()
    total_requests = len(all_latencies)
    succeeded = total_requests - total_errors
    success_rate = (succeeded / total_requests * 100.0) if total_requests else 0.0
    p50 = percentile(all_latencies, 50)
    p95 = percentile(all_latencies, 95)

    print("--- 100-User Concurrency Results ---")
    print(f"Total requests : {total_requests}")
    print(f"Succeeded      : {succeeded}")
    print(f"Errors         : {total_errors}")
    print(f"Success rate   : {success_rate:.2f}%")
    print(f"p50 latency    : {p50:.1f} ms")
    print(f"p95 latency    : {p95:.1f} ms")
    print(f"Total wall time: {wall_seconds:.2f} s")

    return {
        "total_requests": float(total_requests),
        "errors": float(total_errors),
        "success_rate": success_rate,
        "p50_ms": p50,
        "p95_ms": p95,
    }


async def run_signup_spam_burst(
    supabase_url: str,
    anon_key: str,
    burst_size: int = 15,
) -> None:
    """
    Fire a rapid same-IP burst of 15 signup attempts against Supabase Auth
    to prove HTTP 429 rate limiting and/or Turnstile CAPTCHA rejection.
    """
    print(f"\n[2/2] Firing rapid {burst_size}-request same-IP signup burst against Auth...")
    signup_url = f"{supabase_url}/auth/v1/signup"
    headers = build_supabase_headers(anon_key, json_content=True)
    ts = int(time.time())

    async with httpx.AsyncClient(timeout=httpx.Timeout(15.0)) as client:
        async def attempt(i: int) -> Tuple[int, int, str]:
            payload = {
                "email": f"spamcheck_{ts}_{i}@granthika.college",
                "password": "TestSpamPassword!123",
                "data": {
                    "roll_number": f"BOT-{ts}-{i}",
                    "full_name": f"Spam Probe {i}",
                    "role": "student",
                },
            }
            try:
                resp = await client.post(signup_url, json=payload, headers=headers)
                body_snippet = resp.text[:160].replace("\n", " ")
                return i + 1, resp.status_code, body_snippet
            except httpx.HTTPError as exc:
                return i + 1, 0, str(exc)

        outcomes = await asyncio.gather(*(attempt(i) for i in range(burst_size)))

    status_counts: Dict[int, int] = {}
    print("--- Same-IP Signup Burst Responses ---")
    for idx, code, snippet in outcomes:
        status_counts[code] = status_counts.get(code, 0) + 1
        print(f"  Req #{idx:02d} -> HTTP {code} | {snippet}")

    rejected_429 = status_counts.get(429, 0)
    rejected_captcha = sum(
        1 for _, code, snippet in outcomes
        if code in (400, 403, 422) and ("captcha" in snippet.lower() or "turnstile" in snippet.lower())
    )
    print("\n--- Anti-Spam Summary ---")
    print(f"Status distribution : {status_counts}")
    print(f"HTTP 429 rate-limits: {rejected_429}/{burst_size}")
    print(f"CAPTCHA rejections  : {rejected_captcha}/{burst_size}")
    if rejected_429 > 0 or rejected_captcha > 0:
        print("Security verdict    : PASS (Automated signup burst blocked)")
    else:
        print("Security verdict    : CHECK SUPABASE AUTH SETTINGS (Enable Turnstile CAPTCHA & Auth rate limits)")


async def main() -> int:
    default_url, default_key = load_config_defaults()

    parser = argparse.ArgumentParser(description="Granthika 100-User Concurrency & Security Benchmark")
    parser.add_argument("--url", default=default_url, help="Supabase project URL (or set SUPABASE_URL)")
    parser.add_argument("--key", default=default_key, help="Supabase anon public key (or set SUPABASE_ANON_KEY)")
    parser.add_argument("--site-url", default=None, help="Optional deployed frontend URL to include in session flow")
    parser.add_argument("--concurrency", type=int, default=100, help="Concurrent simulated student sessions (default: 100)")
    parser.add_argument("--burst", type=int, default=15, help="Rapid signup burst size (default: 15)")
    args = parser.parse_args()

    if not args.url or not args.key:
        print(
            "Missing SUPABASE_URL or SUPABASE_ANON_KEY.\n"
            "Set environment variables, fill js/config.js, or pass --url and --key.",
            file=sys.stderr,
        )
        return 2

    await run_concurrency_benchmark(args.url, args.key, args.site_url, args.concurrency)
    await run_signup_spam_burst(args.url, args.key, args.burst)
    return 0


if __name__ == "__main__":
    raise SystemExit(asyncio.run(main()))
