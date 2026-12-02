# Painted Style — Standalone Repo

Style Painted dari skill `cartoon-3d-short`, dipisahkan jadi repo sendiri (2026-12-02).
Dunia 3D hand-painted dengan ink outline, karakter kartu 2D.

Dilengkapi 2026-12-02 dari repo sumber (fahniazz/claude-shorts-skills,
`skills/cartoon-3d-short`, lisensi MIT — lihat `LICENSE`): template rail + palace,
script render/QA, preset, bible, references, dan gold ikut ditambahkan.
Template court + diorama (mode PBR) TIDAK di sini — scenenya ada di repo `pbr-repo`.

## Isi
- `src/videos/bridge/` — scene contoh yang jalan (Bridge.tsx, world.ts, toon.ts,
  cast.ts, ink.ts, grade.ts, paint.ts, dll)
- `src/Root.tsx` — satu composition `Painted`, 300 frame (10 dtk), 1080x1920,
  30 fps (story aslinya ±67 dtk — naikin durationInFrames buat full)
- `public/bridge/kenney/` — tempat GLB props opsional (boleh kosong, loader aman)
- `templates/` — template buat episode baru:
  - `rail/` — template default & terbaru (rig spring, face v3.3 emote)
  - `bridge/` — set jembatan sungai (sama dengan scene contoh di `src/`)
  - `palace/` — set istana/Jawa, adegan malam, multi-karakter
  - `scripts/` — render_draft, render_final, fx_gate, frame_check, beat_sheet,
    contact_sheet, cam_speed, dump_shots, export_extras, eleven_voice, dll
  - `audio/` — timeline, sfx, music, mix, dsp (scaffolding audio)
  - `SCRIPT_example.md`, `sandbox_index_example.tsx`, `tsconfig.json`
- `presets/` — preset ekspresi, acting, kamera + REVIEW_RUBRIC
- `bible/` — style bible: style, characters, camera, environment, modes/painted
- `references/` — workflow, rendering, audio, QA, director, storytelling,
  lessons + reports riset look/acting
- `gold/` — LESSONS, ANTI, ref_cards/ink-painted.json, contoh video gold
- `docs/` — SKILL.md + README asli dari skill sumber (referensi)

Catatan: tool `director` (CLI plan) yang disebut di references/DIRECTOR.md
tidak ikut di repo sumber — yang ada cuma dokumennya.

## Jalanin
```bash
npm install
npx remotion studio src/index.ts     # preview
npx remotion render src/index.ts Painted out.mp4 --concurrency=1
```

Dependency dikunci persis (jangan diubah): three 0.170.0,
postprocessing 6.36.6, @react-three/postprocessing 3.0.4, remotion 4.0.540.
Render di mesin tanpa GPU: pakai `REMOTION_GL=swangle`, `--scale=0.5`
lalu upscale ffmpeg ke 1080x1920 biar cepat.
