import hashlib
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

EXTRA = {
    "README.de.md",
    "README.es.md",
    "README.ru.md",
    "demo/index.html",
    "docs/science/SCIENCE.de.md",
    "docs/science/SCIENCE.en.md",
    "docs/science/SCIENCE.es.md",
    "docs/science/SCIENCE.ru.md",
    "docs/science/combined-results.json",
    "docs/science/seedlab-sl21b-results.json",
    "docs/science/seedlab-sl21b-validation.cjs",
    "docs/science/seedlab-sl21c-results.json",
    "docs/science/seedlab-sl21c-validation.cjs",
}

BASE = {
    "README.md",
    "CONTRIBUTING.md",
    "SECURITY.md",
    "LICENSE",
    "NOTICE.md",
    "CHANGELOG.md",
    "package.json",
    "SHA256SUMS.txt",
    ".github/workflows/staging-review.yml",
}

INFRA = {
    "SHA256SUMS.release.txt",
    "tools/validate_release.py",
}

def require(condition, message):
    if not condition:
        raise RuntimeError(message)

def git(*args):
    return subprocess.check_output(
        ["git", "-C", str(ROOT), *args]
    )

def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

def manifest(name):
    result = {}
    rows = (ROOT / name).read_text(
        encoding="ascii"
    ).splitlines()

    for row in rows:
        match = re.fullmatch(
            r"([0-9a-f]{64})  ([A-Za-z0-9_./-]+)",
            row
        )
        require(match is not None, "Invalid manifest row")
        checksum, path = match.groups()
        require(path not in result, "Duplicate path")
        require(not path.startswith("/"), "Absolute path")
        require(".." not in Path(path).parts, "Traversal")
        result[path] = checksum

    return result

def validate_tree(actual, expected):
    require(
        actual == expected,
        f"Unexpected={sorted(actual-expected)} "
        f"Missing={sorted(expected-actual)}"
    )

def verify_hash(path, checksum):
    require(
        digest(path) == checksum,
        f"Checksum mismatch: {path.name}"
    )

def expect_rejection(action):
    try:
        action()
    except RuntimeError:
        return
    raise RuntimeError("Negative test failed")

def main():
    core = manifest("SHA256SUMS.txt")
    extra = manifest("SHA256SUMS.release.txt")

    require(len(core) == 32, "Core count mismatch")
    require(set(extra) == EXTRA, "Release allowlist mismatch")

    for path in core:
        require(
            re.fullmatch(
                r"research/[a-z_]+(?:[.]test)?[.]js|run-tests[.]cjs",
                path
            ) is not None,
            f"Invalid core path: {path}"
        )

    expected = set(core) | BASE | EXTRA | INFRA

    require(len(expected) == 56, "Expected count mismatch")

    actual = set(
        git("ls-files", "-z").decode().split("\0")[:-1]
    )

    validate_tree(actual, expected)

    for path in sorted(actual):
        target = ROOT / path
        require(target.is_file(), f"Missing file: {path}")
        require(not target.is_symlink(), f"Symlink: {path}")
        require(
            target.resolve().is_relative_to(ROOT),
            f"Escaping path: {path}"
        )

    for path, checksum in (core | extra).items():
        verify_hash(ROOT / path, checksum)

    expect_rejection(
        lambda: validate_tree(
            actual | {"unexpected.txt"}, expected
        )
    )

    expect_rejection(
        lambda: validate_tree(
            actual - {"demo/index.html"}, expected
        )
    )

    expect_rejection(
        lambda: verify_hash(
            ROOT / "demo/index.html", "0" * 64
        )
    )

    print("NEGATIVE TESTS: 3/3 PASS")
    print("CORE HASHES: 32/32 PASS")
    print("RELEASE HASHES: 13/13 PASS")
    print("EXACT TRACKED TREE: 56/56 PASS")
    print("RELEASE VALIDATOR PASS")

if __name__ == "__main__":
    main()
