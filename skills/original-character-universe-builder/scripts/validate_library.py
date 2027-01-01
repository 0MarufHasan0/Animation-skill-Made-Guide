#!/usr/bin/env python3
"""Validate a character library folder (original-character-universe-builder).

Usage: python3 validate_library.py <library-folder>

Checks (plain-language report, exit 1 on any FAIL):
- MASTER-STYLE-DNA.json + CHARACTER-INDEX.json exist and parse
- Required DNA fields + palette hex formats
- Every indexed character: spec.json exists, required fields present,
  age_group valid, palette/clothes hex formats valid
- View SVGs exist (front/threequarter/side/back) and the front sheet
  carries all required part-group ids
- Stray palette colours (outside DNA tokens) reported as warnings
"""
import json
import re
import sys
from pathlib import Path

HEX_RE = re.compile(r"^#[0-9a-fA-F]{6}$")
ID_RE = re.compile(r"^[a-z0-9][a-z0-9_-]*$")
AGE_GROUPS = {"child_5", "child_8_12", "teen", "adult", "middle_aged", "elder"}
REQUIRED_PARTS = ["head", "hair", "eyes", "brows", "nose", "mouth", "ears",
                  "body", "arms", "hands", "legs", "feet"]
VIEWS = ["front", "threequarter", "side", "back"]

errors = []
warnings = []


def fail(msg):
    errors.append(msg)


def warn(msg):
    warnings.append(msg)


def load_json(path, label):
    if not path.exists():
        fail(f"{label} missing: {path.name} not found in library root.")
        return None
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except Exception as e:
        fail(f"{label} is not valid JSON ({e}). Fix the commas/quotes in {path.name}.")
        return None


def check_hex(value, where):
    if not isinstance(value, str) or not HEX_RE.match(value):
        fail(f"{where}: colour must look like '#RRGGBB', got {value!r}.")


def main():
    if len(sys.argv) != 2:
        print("Usage: python3 validate_library.py <library-folder>")
        return 2
    root = Path(sys.argv[1])
    if not root.is_dir():
        print(f"FAIL: library folder not found: {root}")
        return 1

    dna = load_json(root / "MASTER-STYLE-DNA.json", "Style DNA")
    index = load_json(root / "CHARACTER-INDEX.json", "Character index")
    if not (root / "README-BN.md").exists():
        warn("README-BN.md missing at library root (add a Bangla readme).")

    dna_hexes = set()
    if dna:
        style_id = dna.get("style_id", "")
        if not isinstance(style_id, str) or not ID_RE.match(style_id or ""):
            fail(f"Style DNA: 'style_id' must be kebab/snake id text, got {style_id!r}.")
        sd = dna.get("style_dna")
        if not isinstance(sd, dict):
            fail("Style DNA: 'style_dna' object missing.")
        else:
            outline = sd.get("outline", {})
            if isinstance(outline, dict) and "color" in outline:
                check_hex(outline["color"], "Style DNA outline.color")
                dna_hexes.add(outline["color"].lower())
            palette = sd.get("palette", {})
            if not isinstance(palette, dict) or not palette:
                fail("Style DNA: 'style_dna.palette' must be a non-empty object of hex colours.")
            else:
                for k, v in palette.items():
                    check_hex(v, f"Style DNA palette.{k}")
                    if isinstance(v, str):
                        dna_hexes.add(v.lower())
            for key in ("face_construction", "rig"):
                if key not in sd:
                    fail(f"Style DNA: 'style_dna.{key}' is missing.")

    characters = []
    if index:
        characters = index.get("characters")
        if not isinstance(characters, list) or not characters:
            fail("Character index: 'characters' must be a non-empty list.")
            characters = []

    seen_ids = set()
    for entry in characters:
        if not isinstance(entry, dict):
            fail("Character index: every entry must be an object.")
            continue
        cid = entry.get("character_id", "")
        if not isinstance(cid, str) or not ID_RE.match(cid or ""):
            fail(f"Character index: bad character_id {cid!r} (use letters/digits/-/_).")
            continue
        if cid in seen_ids:
            fail(f"Duplicate character_id '{cid}' in index.")
        seen_ids.add(cid)
        spec_path = root / "characters" / cid / "spec.json"
        if entry.get("spec") and Path(entry["spec"]).name != "spec.json":
            warn(f"{cid}: index 'spec' field should point to spec.json.")
        if not spec_path.exists():
            fail(f"{cid}: spec file missing at characters/{cid}/spec.json.")
            continue
        try:
            spec = json.loads(spec_path.read_text(encoding="utf-8"))
        except Exception as e:
            fail(f"{cid}: spec.json is not valid JSON ({e}).")
            continue
        if spec.get("character_id") != cid:
            fail(f"{cid}: spec character_id {spec.get('character_id')!r} != index id.")
        age = spec.get("age_group")
        if age not in AGE_GROUPS:
            fail(f"{cid}: age_group must be one of {sorted(AGE_GROUPS)}, got {age!r}.")
        prop = spec.get("proportion", {})
        hu = prop.get("head_units") if isinstance(prop, dict) else None
        if not isinstance(hu, (int, float)) or hu <= 0:
            fail(f"{cid}: proportion.head_units must be a number > 0.")
        face = spec.get("face", {})
        for key in ("shape", "eyes", "brows", "mouth_default"):
            if isinstance(face, dict) and key not in face:
                warn(f"{cid}: face.{key} missing (fill from the locked master spec).")
        hair = spec.get("hair", {})
        if isinstance(hair, dict) and "color" in hair:
            check_hex(hair["color"], f"{cid} hair.color")
        skin = spec.get("skin", {})
        if isinstance(skin, dict) and "hex" in skin:
            check_hex(skin["hex"], f"{cid} skin.hex")
        clothes = spec.get("clothes", {})
        if isinstance(clothes, dict):
            for hk in ("top_hex", "bottom_hex"):
                if hk in clothes:
                    check_hex(clothes[hk], f"{cid} clothes.{hk}")
        palette = spec.get("palette", [])
        if not isinstance(palette, list):
            fail(f"{cid}: palette must be a list of hex colours.")
        else:
            for c in palette:
                check_hex(c, f"{cid} palette")
                if dna_hexes and isinstance(c, str) and c.lower() not in dna_hexes:
                    warn(f"{cid}: palette colour {c} is not in Style DNA tokens (stray colour?).")
        # Views + part groups.
        for view in VIEWS:
            svg = root / "characters" / cid / f"{view}.svg"
            if not svg.exists():
                fail(f"{cid}: missing view sheet characters/{cid}/{view}.svg.")
        front = root / "characters" / cid / "front.svg"
        if front.exists():
            text = front.read_text(encoding="utf-8", errors="ignore")
            missing = [p for p in REQUIRED_PARTS if f'id="{p}"' not in text]
            # Accept clothes-top/clothes-bottom in place of one clothes group.
            if "clothes" not in missing:
                pass
            elif 'id="clothes-top"' in text or 'id="clothes_top"' in text:
                missing.remove("clothes") if "clothes" in missing else None
            if missing:
                fail(f"{cid}: front.svg missing part group(s): {', '.join(missing)}. "
                     "Characters need separable parts (head/hair/eyes/brows/nose/mouth/ears/body/arms/hands/legs/feet/clothes).")

    if warnings:
        print("WARNINGS:")
        for w in warnings:
            print(f" - {w}")
    if errors:
        print(f"FAIL ({len(errors)} problem(s)):")
        for e in errors:
            print(f" - {e}")
        return 1
    print(f"PASS: library OK ({len(seen_ids)} character(s), DNA tokens checked).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
