const fs = require("fs");
const path = require("path");

const root = process.cwd();
const weights = [300, 400, 500, 600, 700, 800, 900];
const subsets = ["arabic", "latin"];

const fontsSrcDir = path.join(root, "node_modules", "@fontsource", "vazirmatn", "files");
const chartSrc = path.join(root, "node_modules", "chart.js", "dist", "chart.umd.js");

const assetsCssDir = path.join(root, "assets", "css");
const assetsFontsDir = path.join(root, "assets", "fonts");
const assetsJsDir = path.join(root, "assets", "js");

fs.mkdirSync(assetsCssDir, { recursive: true });
fs.mkdirSync(assetsFontsDir, { recursive: true });
fs.mkdirSync(assetsJsDir, { recursive: true });

if (!fs.existsSync(chartSrc)) {
  throw new Error("Chart.js UMD bundle was not found in node_modules.");
}
fs.copyFileSync(chartSrc, path.join(assetsJsDir, "chart.umd.min.js"));

const unicodeRanges = {
  arabic:
    "U+0600-06FF,U+0750-077F,U+0870-088E,U+0890-0891,U+0897-08E1,U+08E3-08FF,U+200C-200E,U+2010-2011,U+204F,U+2E41,U+FB50-FDFF,U+FE70-FE74,U+FE76-FEFC,U+102E0-102FB,U+10E60-10E7E,U+10EC2-10EC4,U+10EFC-10EFF,U+1EE00-1EE03,U+1EE05-1EE1F,U+1EE21-1EE22,U+1EE24,U+1EE27,U+1EE29-1EE32,U+1EE34-1EE37,U+1EE39,U+1EE3B,U+1EE42,U+1EE47,U+1EE49,U+1EE4B,U+1EE4D-1EE4F,U+1EE51-1EE52,U+1EE54,U+1EE57,U+1EE59,U+1EE5B,U+1EE5D,U+1EE5F,U+1EE61-1EE62,U+1EE64,U+1EE67-1EE6A,U+1EE6C-1EE72,U+1EE74-1EE77,U+1EE79-1EE7C,U+1EE7E,U+1EE80-1EE89,U+1EE8B-1EE9B,U+1EEA1-1EEA3,U+1EEA5-1EEA9,U+1EEAB-1EEBB,U+1EEF0-1EEF1",
  latin:
    "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD",
};

const cssBlocks = [];

for (const weight of weights) {
  for (const subset of subsets) {
    const fileName = `vazirmatn-${subset}-${weight}-normal.woff2`;
    const srcPath = path.join(fontsSrcDir, fileName);
    const destPath = path.join(assetsFontsDir, fileName);

    if (!fs.existsSync(srcPath)) {
      throw new Error(`Font file missing: ${srcPath}`);
    }

    fs.copyFileSync(srcPath, destPath);

    cssBlocks.push(
      `/* vazirmatn-${subset}-${weight}-normal */\n` +
        `@font-face {\n` +
        `  font-family: 'Vazirmatn';\n` +
        `  font-style: normal;\n` +
        `  font-display: swap;\n` +
        `  font-weight: ${weight};\n` +
        `  src: url('../fonts/${fileName}') format('woff2');\n` +
        `  unicode-range: ${unicodeRanges[subset]};\n` +
        `}`
    );
  }
}

fs.writeFileSync(path.join(assetsCssDir, "vazirmatn.css"), cssBlocks.join("\n\n") + "\n", "utf8");
console.log("Offline font and Chart.js assets prepared successfully.");
