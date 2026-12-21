// Builds the static GitHub Pages version into dist/pages.
// PAGES_BASE is the repository subpath, e.g. "/vanta/". In GitHub Actions it is derived from the
// repository name. The seven scroll films must be present in media/ (they are not in the Lovable
// repository, where they are served from its CDN).
import { execFileSync, execSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const repo = process.env.GITHUB_REPOSITORY?.split("/")[1];
const raw = process.env.PAGES_BASE ?? (repo ? `/${repo}/` : undefined);
if (!raw) {
  console.error('Set PAGES_BASE to the repository subpath, for example PAGES_BASE="/vanta/".');
  process.exit(1);
}
const base = `/${raw.replace(/^\/+|\/+$/g, "")}/`.replace("//", "/");

const films = readdirSync("src/assets")
  .filter((file) => file.endsWith(".mp4.asset.json"))
  .map((file) => JSON.parse(readFileSync(join("src/assets", file), "utf8")).original_filename);
const missing = films.filter((file) => !existsSync(join("media", file)));
if (missing.length) {
  console.error(`Missing media files in media/:\n${missing.map((file) => `  - media/${file}`).join("\n")}`);
  process.exit(1);
}
for (const name of ["VITE_SUPABASE_URL", "VITE_SUPABASE_PUBLISHABLE_KEY"]) {
  if (!process.env[name] && !existsSync(".env")) {
    console.error(`${name} is not set. Copy .env.example to .env or set repository variables.`);
    process.exit(1);
  }
}

execSync("vite build", {
  stdio: "inherit",
  env: { ...process.env, PAGES_BASE: base, VITE_MEDIA_BASE: `${base}media/` },
});

const out = "dist/pages";
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
const client = [".output/public", "dist/client"].find((dir) => existsSync(join(dir, "_shell.html")));
if (!client) throw new Error("Could not find the generated SPA shell after the Vite build.");
cpSync(client, out, { recursive: true });
rmSync(join(out, "_headers"), { force: true });
renameSync(join(out, "_shell.html"), join(out, "index.html"));
// GitHub Pages serves 404.html for unknown paths, which lets a refreshed deep link start the app.
cpSync(join(out, "index.html"), join(out, "404.html"));
// Real directories return HTTP 200 instead of the Pages 404 fallback on refresh.
for (const route of ["about", "collection", "performance", "contact", "account", "admin", "reset-password", "shop", "shop/noctis", "shop/aura", "shop/rift", "cart", "checkout"]) {
  mkdirSync(join(out, route), { recursive: true });
  cpSync(join(out, "index.html"), join(out, route, "index.html"));
}
writeFileSync(join(out, ".nojekyll"), "");
mkdirSync(join(out, "media"), { recursive: true });
for (const file of films) {
  const input = join("media", file);
  const webm = join(out, "media", file.replace(/\.mp4$/, ".webm"));
  cpSync(input, join(out, "media", file));
  execFileSync("ffmpeg", ["-v","error","-y","-i",input,"-an","-vf","scale=-2:540",
    "-c:v","libvpx-vp9","-crf","33","-b:v","0","-deadline","realtime","-cpu-used","6","-g","15","-threads","2",webm], {stdio:"inherit"});
}
console.log(`GitHub Pages build ready in ${out} for ${base}`);
