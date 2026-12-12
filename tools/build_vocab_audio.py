"""Tạo file audio MP3 cho bộ từ vựng (600 từ & 300 Phrasal Verbs) với giọng US · Emma (en-US-EmmaNeural, -15%).

Xuất từng file MP3 tại assets/audio/vocab/<id>.mp3 (w1..w600, pv1..pv300).

Chạy:
    python tools/build_vocab_audio.py          # mặc định: 600 từ
    python tools/build_vocab_audio.py pv       # 300 Phrasal Verbs
    python tools/build_vocab_audio.py listening # từ vựng Luyện nghe Test 01 -> assets/audio/vocab/words/<slug>.mp3
    python tools/build_vocab_audio.py all      # cả 600 từ + 300 Phrasal Verbs
    python tools/build_vocab_audio.py pv --force
"""
import asyncio
import json
import os
import subprocess
import sys

from edge_tts import Communicate

VOICE = "en-US-EmmaNeural"
RATE = "-15%"
CONCURRENCY = 16
MAX_RETRIES = 4
FORCE = "--force" in sys.argv
TARGET = next((a for a in sys.argv[1:] if not a.startswith("-")), "600")

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TOEIC_ROOT = os.path.join(ROOT, "en", "toeic")
OUT_DIR = os.path.join(TOEIC_ROOT, "assets", "audio", "vocab")


def load_words(target):
    """Trích xuất danh sách từ từ data/*.js hoặc tools/listening_vocab/*.json."""
    if target in ("listening", "transcript", "wordfamily"):
        file_map = {
            "listening": "all_missing.json",
            "transcript": "transcript_missing.json",
            "wordfamily": "word_family_missing.json",
        }
        src = os.path.join(ROOT, "tools", "listening_vocab", file_map[target])
        with open(src, encoding="utf-8") as f:
            items = json.load(f)
        seen = set()
        out = []
        for it in items:
            slug = it["slug"]
            if slug in seen:
                continue
            seen.add(slug)
            out.append({"id": os.path.join("words", slug), "word": it["word"]})
        return out

    parts = []
    if target in ("600", "all"):
        parts.append("require('./data/vocab_data.js'); for(const t of window.BARRONS_600_TOPICS){ for(const w of t.words) list.push({id:w.id, word:w.word}); }")
    if target in ("pv", "all"):
        parts.append("require('./data/phrasal_verbs_data.js'); for(const t of window.PHRASAL_VERBS_300_TOPICS){ for(const w of t.words) list.push({id:w.id, word:w.word}); }")
    if not parts:
        raise ValueError(f"Unknown target: {target}. Use 600, pv, listening, or all.")

    js_code = "global.window={}; const list=[]; " + " ".join(parts) + " console.log(JSON.stringify(list));"
    res = subprocess.run(
        ["node", "-e", js_code],
        cwd=TOEIC_ROOT,
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=True,
    )
    return json.loads(res.stdout)


async def synth_one(sem, item):
    out_path = os.path.join(OUT_DIR, f"{item['id']}.mp3")
    if not FORCE and os.path.exists(out_path) and os.path.getsize(out_path) > 0:
        return "skipped"

    tmp_path = out_path + ".tmp.mp3"
    async with sem:
        for attempt in range(MAX_RETRIES):
            try:
                await Communicate(item["word"], VOICE, rate=RATE).save(tmp_path)
                if os.path.exists(tmp_path) and os.path.getsize(tmp_path) > 0:
                    os.replace(tmp_path, out_path)
                    return "created"
            except Exception:
                if os.path.exists(tmp_path):
                    os.remove(tmp_path)
                if attempt == MAX_RETRIES - 1:
                    raise
                await asyncio.sleep(0.8 * (attempt + 1))
    return "failed"


async def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    if TARGET in ("listening", "transcript", "wordfamily"):
        os.makedirs(os.path.join(OUT_DIR, "words"), exist_ok=True)
    words = load_words(TARGET)
    print(f"Loaded {len(words)} items (target={TARGET}). Voice: {VOICE} ({RATE}) -> {OUT_DIR}")

    sem = asyncio.Semaphore(CONCURRENCY)
    results = await asyncio.gather(*(synth_one(sem, w) for w in words))

    created = results.count("created")
    skipped = results.count("skipped")
    failed = len(results) - created - skipped
    print(f"Done: created={created}, skipped={skipped}, failed={failed}, total={len(words)}")
    if failed:
        sys.exit(1)


if __name__ == "__main__":
    asyncio.run(main())
