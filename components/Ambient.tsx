// Global site background — MeshGradient (paper-design shaders).
//
// The shader runs on ALL viewports. Mobile gets the same gradient, same
// colours, same motion, rendered at a lower pixel budget: see `maxPixelCount`
// in components/ui/background-paper-shaders.tsx. That is the "1080p instead of
// 4K" control — the shader draws into a smaller buffer and the browser scales
// it up, which is invisible on a soft gradient and cuts fragment work sharply.
//
// (An earlier revision replaced this with a static CSS gradient on phones while
// chasing a duplicated-layer artefact. The resolution cap is the correct lever,
// not removal.)
import { BackgroundPaperShaders } from "@/components/ui/background-paper-shaders";

export default function Ambient() {
  return <BackgroundPaperShaders />;
}
