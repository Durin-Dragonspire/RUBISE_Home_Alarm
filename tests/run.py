"""Run RUBISE's tests, each file in a process of its own.

    python tests/run.py                     everything
    python tests/run.py test_open_sensors   one file, or a pattern such as "test_mqtt*"

The files can't share a process, because each one brings its own stand-ins for
Home Assistant. Tests in a real browser only run when you name them, because they
need Playwright.
"""
from __future__ import annotations

import argparse
import os
import re
import shutil
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor, as_completed
from fnmatch import fnmatch
from pathlib import Path

TESTS = Path(__file__).resolve().parent
REPOSITORY = TESTS.parent
INTEGRATION = REPOSITORY / "custom_components" / "home_alarm"
if not INTEGRATION.is_dir():  # the development repository has it at the root
    INTEGRATION = REPOSITORY


def run(path: Path) -> tuple[bool, str]:
    if path.suffix == ".mjs":
        command = ["node", "--test", str(path)]
    else:
        command = [sys.executable, "-X", "utf8", "-m", "unittest", "-v", f"tests.{path.stem}"]
    folders = [str(REPOSITORY), str(TESTS), str(INTEGRATION), os.environ.get("PYTHONPATH", "")]
    env = os.environ | {"PYTHONPATH": os.pathsep.join(filter(None, folders)), "PYTHONDONTWRITEBYTECODE": "1"}
    try:
        done = subprocess.run(command, cwd=INTEGRATION, env=env, capture_output=True, text=True,
                              encoding="utf-8", errors="replace", timeout=300)
    except subprocess.TimeoutExpired:
        return False, "stopped after 300 seconds"
    output = done.stdout + done.stderr
    return done.returncode == 0, output


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("patterns", nargs="*", help="names of test files, such as test_mqtt*")
    parser.add_argument("--jobs", type=int, default=max(2, (os.cpu_count() or 4) // 2),
                        help="how many files run at the same time")
    args = parser.parse_args()
    # A Windows console or log file can't show every character a test prints.
    sys.stdout.reconfigure(errors="replace")
    files = sorted({
        path for pattern in args.patterns or ["*"] for tests in ("test_*.py", "*.test.mjs")
        for path in TESTS.glob(tests)
        if fnmatch(path.name.split(".")[0], Path(pattern).name.split(".")[0])
        and (args.patterns or "browser" not in path.name)
    })
    if not files:
        parser.error("no test file has that name")
    if not shutil.which("node"):
        parser.error("the tests need Node.js")
    failed, skipped = [], {}
    with ThreadPoolExecutor(args.jobs) as pool:
        jobs = {pool.submit(run, path): path.name for path in files}
        for job in as_completed(jobs):
            passed, output = job.result()
            for reason in re.findall(r"skipped [\"'](.+)[\"']$", output, re.M):
                skipped[reason] = skipped.get(reason, 0) + 1
            if not passed:
                failed.append(jobs[job])
                print(f"\n=== {jobs[job]}\n{output}")
    print(f"{len(files) - len(failed)} of {len(files)} test files passed")
    for reason, times in sorted(skipped.items()):
        print(f"skipped {times}: {reason}")
    for name in sorted(failed):
        print(f"FAILED {name}")
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
