"""Secure local helper to update and publish Meet Pidhadiya's resume to GitHub Pages."""

from __future__ import annotations

import argparse
from datetime import date
import json
from pathlib import Path
import shutil
import subprocess
import sys

BASE_DIR = Path(__file__).resolve().parent.parent
RESUME_DATA_PATH = BASE_DIR / "data" / "resume-data.js"
TARGET_PDF_PATH = BASE_DIR / "assets" / "resume.pdf"
MAX_PDF_BYTES = 10 * 1024 * 1024


def load_resume_js(path: Path = RESUME_DATA_PATH) -> tuple[dict, dict]:
    raw = path.read_text(encoding="utf-8")
    cfg_marker = "const RESUME_CONFIG ="
    data_marker = "const RESUME_DATA ="
    end_marker = "\nif (typeof window"

    c_idx = raw.find(cfg_marker)
    d_idx = raw.find(data_marker)
    e_idx = raw.find(end_marker)
    if c_idx == -1 or d_idx == -1 or e_idx == -1:
        raise ValueError("Could not parse data/resume-data.js structure")

    cfg_str = raw[raw.find("{", c_idx) : d_idx].strip().rstrip(";").strip()
    data_str = raw[raw.find("{", d_idx) : e_idx].strip().rstrip(";").strip()
    return json.loads(cfg_str), json.loads(data_str)


def write_resume_js(cfg: dict, data: dict, path: Path = RESUME_DATA_PATH) -> None:
    content = (
        "// Single source of truth for Meet Pidhadiya's Resume (resume.html).\n"
        "// To switch to a PDF resume anytime, double-click `update-resume.bat` (or drag & drop your PDF onto it).\n"
        "// To edit the structured HTML resume text directly, update the fields in RESUME_DATA below.\n\n"
        f"const RESUME_CONFIG = {json.dumps(cfg, indent=2, ensure_ascii=False)};\n\n"
        f"const RESUME_DATA = {json.dumps(data, indent=2, ensure_ascii=False)};\n\n"
        'if (typeof window !== "undefined") {\n'
        "  window.RESUME_CONFIG = RESUME_CONFIG;\n"
        "  window.RESUME_DATA = RESUME_DATA;\n"
        "}\n"
        'if (typeof module !== "undefined" && module.exports) {\n'
        "  module.exports = { RESUME_CONFIG, RESUME_DATA };\n"
        "}\n"
    )
    path.write_text(content, encoding="utf-8")


def validate_pdf(pdf_path: Path) -> None:
    if not pdf_path.exists() or not pdf_path.is_file():
        raise FileNotFoundError(f"File not found: {pdf_path}")
    if pdf_path.suffix.lower() != ".pdf":
        raise ValueError("Only .pdf files are allowed for security.")
    size = pdf_path.stat().st_size
    if size <= 0 or size > MAX_PDF_BYTES:
        raise ValueError(f"PDF size must be between 1 byte and 10 MB (got {size} bytes).")
    header = pdf_path.read_bytes()[:5]
    if header != b"%PDF-":
        raise ValueError("Selected file does not have a valid %PDF- header.")


def git_publish(message: str) -> None:
    subprocess.run(["git", "-C", str(BASE_DIR), "add", "data/resume-data.js", "assets/resume.pdf"], check=False)
    subprocess.run(["git", "-C", str(BASE_DIR), "add", "-u", "assets"], check=False)
    status = subprocess.run(
        ["git", "-C", str(BASE_DIR), "status", "--porcelain"],
        capture_output=True,
        text=True,
        check=True,
    )
    if not status.stdout.strip():
        print("No changes to publish.")
        return
    subprocess.run(["git", "-C", str(BASE_DIR), "commit", "-m", message], check=True)
    subprocess.run(["git", "-C", str(BASE_DIR), "push", "origin", "main"], check=True)
    print("Published! Live in ~30-60s at: https://meetpidhadiya008.github.io/resume.html")


def main() -> None:
    parser = argparse.ArgumentParser(description="Update Meet Pidhadiya's resume securely")
    parser.add_argument("--pdf", help="Path to new PDF resume file")
    parser.add_argument("--mode", choices=["html", "pdf"], help="Switch display mode")
    parser.add_argument("--no-push", action="store_true", help="Update locally without git push")
    args = parser.parse_args()

    cfg, data = load_resume_js()

    if args.pdf:
        src = Path(args.pdf.strip().strip('"'))
        validate_pdf(src)
        TARGET_PDF_PATH.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(src, TARGET_PDF_PATH)
        cfg["mode"] = "pdf"
        cfg["pdfPath"] = "assets/resume.pdf"
        cfg["updatedAt"] = date.today().isoformat()
        write_resume_js(cfg, data)
        print(f"Copied PDF to {TARGET_PDF_PATH} and switched mode to 'pdf'.")
        if not args.no_push:
            git_publish(f"Update resume PDF ({cfg['updatedAt']})")
        return

    if args.mode:
        if args.mode == "pdf" and not TARGET_PDF_PATH.exists():
            raise FileNotFoundError("assets/resume.pdf does not exist yet. Provide --pdf <path> first.")
        cfg["mode"] = args.mode
        cfg["updatedAt"] = date.today().isoformat()
        write_resume_js(cfg, data)
        print(f"Switched resume mode to '{args.mode}'.")
        if not args.no_push:
            git_publish(f"Switch resume mode to {args.mode}")
        return

    # Interactive menu when double-clicked via update-resume.bat
    print("==============================================")
    print("  Meet Pidhadiya - Easy Resume Updater")
    print(f"  Current mode: {cfg.get('mode', 'html').upper()}")
    print("==============================================")
    print("1. Upload / Replace Resume with a new PDF file (Recommended)")
    print("2. Switch back to Structured HTML Resume (data/resume-data.js)")
    print("3. Publish edits made to data/resume-data.js")
    print("4. Exit")
    choice = input("\nSelect option (1-4): ").strip()

    if choice == "1":
        raw_path = input("Drag & drop your PDF here (or paste full path) and press Enter:\n> ").strip().strip('"')
        src = Path(raw_path)
        validate_pdf(src)
        shutil.copy2(src, TARGET_PDF_PATH)
        cfg["mode"] = "pdf"
        cfg["pdfPath"] = "assets/resume.pdf"
        cfg["updatedAt"] = date.today().isoformat()
        write_resume_js(cfg, data)
        print(f"\nUpdated {TARGET_PDF_PATH}!")
        if input("Publish live to GitHub Pages now? (y/n): ").strip().lower() == "y":
            git_publish(f"Update resume PDF ({cfg['updatedAt']})")
    elif choice == "2":
        cfg["mode"] = "html"
        cfg["updatedAt"] = date.today().isoformat()
        write_resume_js(cfg, data)
        print("\nSwitched back to HTML resume mode.")
        if input("Publish live to GitHub Pages now? (y/n): ").strip().lower() == "y":
            git_publish(f"Switch resume mode to html ({cfg['updatedAt']})")
    elif choice == "3":
        git_publish(f"Update resume content ({date.today().isoformat()})")
    else:
        print("Cancelled.")


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"\nERROR: {exc}", file=sys.stderr)
        sys.exit(1)
