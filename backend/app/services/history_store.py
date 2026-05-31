import json
from pathlib import Path
from typing import Any

HISTORY_FILE = Path("storage/history.json")


def load_history() -> list[dict[str, Any]]:
    if not HISTORY_FILE.exists():
        return []

    try:
        return json.loads(HISTORY_FILE.read_text(encoding="utf-8"))
    except json.JSONDecodeError:
        return []


def append_history(item: dict[str, Any]) -> None:
    HISTORY_FILE.parent.mkdir(parents=True, exist_ok=True)
    history = load_history()
    history.insert(0, item)
    HISTORY_FILE.write_text(
        json.dumps(history[:50], ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
