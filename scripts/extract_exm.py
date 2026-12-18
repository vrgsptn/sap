#!/usr/bin/env python3
"""
Extract questions from Exam Software (.exm) binary file into structured JSON.

Format reverse-engineered from SAP01 V4(jumat).exm:
- Fixed-length records of 29,708 bytes each (Record 0 = file header, Records 1..N = questions).
- Record 0 starts with b"\x00\x00This file is created by 'Exam' software."
- Each question record (29,708 bytes):
    - [0:2]       uint16 LE question type (1 = multiple-choice / single-answer)
    - [2:2002]    Question text (2,000 bytes, Caesar +1 encoded, 0x01-terminated, space-padded)
    - [2002:4002] Option 1 (2,000 bytes, same encoding)
    - [4002:6002] Option 2 (2,000 bytes, same encoding)
    - [6002:8002] Option 3 (2,000 bytes, same encoding)
    - [8002:10002] Option 4 (2,000 bytes, same encoding)
    - [10002:12002] Option 5 (2,000 bytes, same encoding)
    - [12002:14002] Option 6 (2,000 bytes, same encoding)
    - [14452:14464] 6 x uint16 LE answer flags (1 = correct, 0 = incorrect)
    - [17690:27690] Explanation text (10,000 bytes, same encoding; empty in this file)
"""

import argparse
import json
import re
import struct
from pathlib import Path

RECORD_SIZE = 29708
HEADER_MAGIC = b"\x00\x00This file is created by 'Exam' software."
OPTION_KEYS = ["A", "B", "C", "D", "E", "F"]
OPTION_PREFIX_RE = re.compile(r"^\d+\.\s+")


def decode_slot(raw: bytes) -> str:
    """Decode a Caesar +1 encoded, 0x01-terminated, space-padded text slot."""
    term_idx = raw.find(b"\x01")
    if term_idx != -1:
        payload = raw[:term_idx]
    else:
        payload = raw.rstrip(b" ")
    decoded = bytes((b - 1) % 256 for b in payload)
    text = decoded.decode("cp1252")
    return text.replace("\r\n", "\n").replace("\r", "\n").strip()


def extract_exm(exm_path: Path, title: str = "SAP01 V4 (Jumat)") -> dict:
    data = exm_path.read_bytes()
    if not data.startswith(HEADER_MAGIC):
        raise ValueError(f"Unexpected header in {exm_path}: {data[:48]!r}")
    if len(data) % RECORD_SIZE != 0:
        raise ValueError(
            f"File size {len(data)} is not a multiple of record size {RECORD_SIZE}"
        )

    num_records = len(data) // RECORD_SIZE
    questions = []

    for rec_idx in range(1, num_records):
        rec = data[rec_idx * RECORD_SIZE : (rec_idx + 1) * RECORD_SIZE]
        q_text = decode_slot(rec[2:2002])
        if not q_text:
            raise ValueError(f"Record {rec_idx} has empty question text")

        raw_options = [
            decode_slot(rec[2002 + i * 2000 : 2002 + (i + 1) * 2000])
            for i in range(6)
        ]
        answer_flags = struct.unpack("<6H", rec[14452:14464])
        explanation = decode_slot(rec[17690:27690])

        options = []
        answers = []
        for idx, opt_text in enumerate(raw_options):
            if not opt_text:
                if answer_flags[idx]:
                    raise ValueError(
                        f"Record {rec_idx}: answer flag set for empty option slot {idx}"
                    )
                continue
            key = OPTION_KEYS[len(options)]
            cleaned_opt = OPTION_PREFIX_RE.sub("", opt_text).strip()
            options.append({"key": key, "text": cleaned_opt})
            if answer_flags[idx]:
                answers.append(key)

        if not options:
            raise ValueError(f"Record {rec_idx} has no options")
        if not answers:
            raise ValueError(f"Record {rec_idx} has no answer key")

        option_key_set = {opt["key"] for opt in options}
        for ans in answers:
            if ans not in option_key_set:
                raise ValueError(
                    f"Record {rec_idx}: answer key {ans!r} not in options {option_key_set}"
                )

        q_type = "single" if len(answers) == 1 else "multiple"
        questions.append(
            {
                "id": rec_idx,
                "number": rec_idx,
                "type": q_type,
                "section": "",
                "question": q_text,
                "options": options,
                "answers": answers,
                "explanation": explanation,
                "images": [],
            }
        )

    return {
        "title": title,
        "source": exm_path.name,
        "questions": questions,
    }


def main() -> None:
    parser = argparse.ArgumentParser(description="Extract Exam Software .exm to JSON")
    parser.add_argument(
        "--input",
        type=Path,
        default=Path(r"D:\wu\SAP01 V4(jumat).exm"),
        help="Path to input .exm file",
    )
    parser.add_argument(
        "--output",
        type=Path,
        default=Path(r"D:\wu\sap01-practice-web\data\questions_en.json"),
        help="Path to output JSON file",
    )
    parser.add_argument(
        "--title",
        type=str,
        default="SAP01 V4 (Jumat)",
        help="Quiz title",
    )
    args = parser.parse_args()

    result = extract_exm(args.input, title=args.title)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(
        json.dumps(result, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )

    total = len(result["questions"])
    single = sum(1 for q in result["questions"] if q["type"] == "single")
    multiple = sum(1 for q in result["questions"] if q["type"] == "multiple")
    with_expl = sum(1 for q in result["questions"] if q["explanation"])
    with_imgs = sum(1 for q in result["questions"] if q["images"])
    print(
        f"Extracted {total} questions ({single} single, {multiple} multiple, "
        f"{with_expl} with explanations, {with_imgs} with images) -> {args.output}"
    )


if __name__ == "__main__":
    main()
