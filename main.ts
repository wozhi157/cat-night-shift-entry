// One Image: A Cat Working the Night Shift at a Convenience Store
// Entry image: 猫咪夜班参赛图.png (1024x1024)
import { copyFileSync, existsSync, mkdirSync } from "node:fs";

const source = "猫咪夜班参赛图.png";
if (!existsSync(source)) throw new Error(`Missing entry image: ${source}`);
mkdirSync("out", { recursive: true });
copyFileSync(source, "out/cat-night-shift.png");
console.log("Entry image copied to out/cat-night-shift.png");
