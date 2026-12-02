# Painted Style — Standalone Repo

Style Painted dari skill `cartoon-3d-short`, dipisahkan jadi repo sendiri (2026-12-02).
Sumber: template `bridge` — dunia 3D hand-painted dengan ink outline
(jembatan rantai + kota lukis), karakter kartu 2D.

## Isi
- `src/videos/bridge/` — scene lengkap (Bridge.tsx, world.ts, toon.ts, cast.ts,
  ink.ts, grade.ts, paint.ts, dll)
- `src/Root.tsx` — satu composition `Painted`, 300 frame (10 dtk), 1080x1920,
  30 fps (story aslinya ±67 dtk — naikin durationInFrames buat full)
- `public/bridge/kenney/` — tempat GLB props opsional (boleh kosong, loader aman)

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
