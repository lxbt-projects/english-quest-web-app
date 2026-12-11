#!/usr/bin/env python3
"""Copy the carrier sentences from the review files into the mission data.

    python3 scripts/apply-sentences.py            # every shipped mission
    python3 scripts/apply-sentences.py 2 4        # just those

Reads `tasks/mission-input/mission-N-sentences.md` and writes `sentence:` into
`src/data/mission-N.ts`. Run it again after editing a review file: it replaces
an item's existing sentence rather than adding a second one, so it is safe to
re-run as often as you revise the wording.

The review file is the source of truth for the sentences, and nothing else.
The Word and Accepted columns are read only to check that the file still lines
up with the data; this script never writes them.

Rows match by position inside their pack, so a row must not be added, removed
or reordered. If the count stops matching, the script refuses the whole
mission rather than shifting every sentence by one.
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PACK_HEADING = re.compile(r"^## .*\(`?(ex-[\d-]+)`?\)\s*$")


def parse_review(path: Path) -> dict[str, list[tuple[str, str]]]:
    """-> {exercise id: [(word, sentence), ...]} in the file's own order."""
    packs: dict[str, list[tuple[str, str]]] = {}
    current: str | None = None
    for line in path.read_text(encoding="utf-8").splitlines():
        heading = PACK_HEADING.match(line)
        if heading:
            current = heading.group(1)
            packs[current] = []
            continue
        if current is None or not line.startswith("|"):
            continue
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if len(cells) < 3 or cells[0] in ("Word", "---"):
            continue
        word, sentence = cells[0], cells[1]
        if sentence in ("", "—"):      # deliberately left as a bare word
            continue
        packs[current].append((word.rstrip(" ‡"), sentence))
    return packs


def ts_string(value: str) -> str:
    """A TS literal for `value`, quoted so nothing inside needs escaping."""
    if "'" in value and '"' not in value:
        return json.dumps(value, ensure_ascii=False)
    return "'" + value.replace("\\", "\\\\").replace("'", "\\'") + "'"


def apply(number: int) -> bool:
    review = ROOT / "tasks" / "mission-input" / f"mission-{number}-sentences.md"
    data = ROOT / "src" / "data" / f"mission-{number}.ts"
    if not review.exists():
        print(f"mission {number}: no review file, skipped")
        return True

    packs = parse_review(review)
    text = data.read_text(encoding="utf-8")
    written = 0

    for exercise_id, rows in packs.items():
        for index, (word, sentence) in enumerate(rows, start=1):
            item_id = f"{exercise_id}-{index}"
            # The item block runs from its id to the next id or the end. In
            # mission 1 the items are inlined in the phase tree and in the
            # others they sit in a top-level const, but both spell the id the
            # same way, so anchoring on the id covers every file.
            anchor = re.search(rf"^(\s*)id: '{re.escape(item_id)}',$", text, re.M)
            if not anchor:
                print(f"  ! {item_id} not found in {data.name}")
                return False
            indent = anchor.group(1)
            block_start = anchor.end()
            nxt = re.search(r"^\s*id: '", text[block_start:], re.M)
            block_end = block_start + (nxt.start() if nxt else len(text) - block_start)
            block = text[block_start:block_end]

            prompt = re.search(r"^\s*prompt: (.*)$", block, re.M)
            if not prompt:
                print(f"  ! {item_id} has no prompt line")
                return False
            # The review file's Word column must still name this item's word,
            # or the rows and the data have drifted apart.
            if word.lower() not in prompt.group(1).lower():
                print(f"  ! {item_id}: review says {word!r}, data says {prompt.group(1)}")
                return False

            line = f"{indent}sentence: {ts_string(sentence)},"
            existing = re.search(r"^\s*sentence: .*$", block, re.M)
            if existing:
                block = block[: existing.start()] + line + block[existing.end():]
            else:
                block = block[: prompt.end()] + "\n" + line + block[prompt.end():]
            text = text[:block_start] + block + text[block_end:]
            written += 1

    data.write_text(text, encoding="utf-8")
    print(f"mission {number}: {written} sentences written to {data.name}")
    return True


def main() -> int:
    numbers = [int(a) for a in sys.argv[1:]] or [1, 2, 3, 4, 5, 6]
    return 0 if all(apply(n) for n in numbers) else 1


if __name__ == "__main__":
    raise SystemExit(main())
