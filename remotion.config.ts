// CLI defaults for every render / still in this project (same GL choice as the minecraft engine:
// ANGLE on GPU machines; set REMOTION_GL=swangle on machines without a usable GPU).
import { Config } from "@remotion/cli/config";

type OpenGlRenderer = "swangle" | "angle" | "egl" | "swiftshader" | "vulkan" | "angle-egl";
Config.setChromiumOpenGlRenderer((process.env.REMOTION_GL as OpenGlRenderer) || "angle");
