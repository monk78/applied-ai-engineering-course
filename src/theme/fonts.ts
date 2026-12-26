import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

/** Fonts ship with the project, so a render never depends on a font server. */
export const loadFonts = () => {
  void loadFont({ family: "Geist", url: staticFile("fonts/Geist.woff2"), weight: "100 900" });
  void loadFont({
    family: "JetBrains Mono",
    url: staticFile("fonts/JetBrainsMono.woff2"),
    weight: "100 800",
  });
};
