// Redraws the world map inside index.html from the app's own offline datasets
// (Natural Earth, public domain). Only needed when those datasets change:
//   node tools/build-map.mjs ../TravelOS/app/assets/data
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dir = process.argv[2];
const json = (f) => JSON.parse(readFileSync(join(dir, f), "utf8"));
const { shapes, coordinateScale: scale } = json("map_shapes.json");
const raw = json("destinations.json");
const byId = new Map((raw.destinations ?? raw).map((d) => [d.id, d]));

// The picture the page opens with; it matches the app screenshots below it.
const sample = {
  visited: ["ca", "mx", "br", "pe", "is", "de", "it", "gr", "ma", "eg", "th", "jp", "au"],
  planned: ["fr", "es", "pt"],
  wishlist: ["nz", "za", "no", "in"],
};

// Robinson projection, tabulated every five degrees.
const X = [1, .9986, .9954, .99, .9822, .973, .96, .9427, .9216, .8962, .8679, .835, .7986, .7597, .7186, .6732, .6213, .5722, .5322];
const Y = [0, .062, .124, .186, .248, .31, .372, .434, .4958, .5571, .6176, .6769, .7346, .7903, .8435, .8936, .9394, .9761, 1];
const K = 1600 / (2 * .8487 * Math.PI);
const project = (lon, lat) => {
  const a = Math.abs(lat) / 5, i = Math.min(17, Math.floor(a)), t = a - i;
  const x = .8487 * (X[i] + (X[i + 1] - X[i]) * t) * lon * Math.PI / 180;
  const y = 1.3523 * (Y[i] + (Y[i + 1] - Y[i]) * t) * Math.sign(lat);
  return [Math.round(800 + x * K), Math.round((project.top - y) * K)];
};
project.top = 1.3523 * .97;

const paths = [];
for (const s of shapes) {
  if (s.id === "aq") continue; // Off the frame in the app as well.
  const d = s.rings.map((r) => {
    let out = "", last = "";
    for (let i = 0; i < r.length; i += 2) {
      const p = project(r[i] / scale, r[i + 1] / scale).join(" ");
      if (p !== last) out += (out ? "L" : "M") + p;
      last = p;
    }
    return out + "z";
  }).join("");
  const dest = byId.get(s.id);
  const status = Object.keys(sample).find((k) => sample[k].includes(s.id));
  paths.push(`<path id="m-${s.id}" data-n="${dest.names.cs}"${status ? ` class="${status}"` : ""} d="${d}"/>`);
}

const page = new URL("../index.html", import.meta.url);
const html = readFileSync(page, "utf8");
const next = html.replace(/(<!-- map -->)[\s\S]*?(<!-- \/map -->)/, (_, a, b) => `${a}\n${paths.join("\n")}\n${b}`);
if (!next.includes('id="m-cz"')) throw new Error("index.html has no <!-- map --> markers");
writeFileSync(page, next);
console.log(`${paths.length} shapes`);
