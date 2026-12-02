import React from "react";
import { Composition } from "remotion";
import { BridgeShort } from "./videos/bridge/Bridge";

// Painted style — standalone repo (dipisahkan dari styles-project, 2026-12-02)
// Bridge template dari skill cartoon-3d-short: dunia 3D hand-painted + ink
// outline, karakter kartu 2D. Story aslinya ~67 dtk; composition ini dibatasi
// 300 frame (10 dtk) buat contoh — naikin durationInFrames buat full story.
export const Root: React.FC = () => (
  <Composition id="Painted" component={BridgeShort} durationInFrames={300} fps={30} width={1080} height={1920} />
);
