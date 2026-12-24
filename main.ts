// Lantern Vale — 书童
// make.fun「Make the best open world game」参赛入口（Node 22，零依赖）。
// 把 game/ 与 screenshots/ 复制到 /output（本地用 MAKEFUN_OUTPUT_DIR 代替），
// 并用官方 vendor 库的 buildDossier 写 /output/dossier.json 交给评委。
// 本地试玩：node serve.ts 后打开 http://localhost:8080（Three.js 已
// vendored 在 game/vendor/，全离线、无 CDN、无网络请求）。
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, type DossierCaps } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
console.log(`Lantern Vale handed in: game + screenshots + dossier.json -> ${out}`);
