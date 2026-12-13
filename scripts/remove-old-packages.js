const { readdirSync, statSync, unlinkSync } = require("node:fs");
const { join } = require("node:path");
const { name, version } = require("../package.json");

const root = join(__dirname, "..");
const filenamePrefix = `${name}-`;
const packagePath = join(root, `${filenamePrefix}${version}.vsix`);
const stableVersion = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;

if (stableVersion.test(version) && statSync(packagePath, { throwIfNoEntry: false })?.isFile()) {
  const compareVersion = new Intl.Collator("en", { numeric: true }).compare;
  for (const file of readdirSync(root, { withFileTypes: true })) {
    if (!file.isFile() || !file.name.startsWith(filenamePrefix) || !file.name.endsWith(".vsix")) {
      continue;
    }

    const packagedVersion = file.name.slice(filenamePrefix.length, -".vsix".length);
    if (stableVersion.test(packagedVersion) && compareVersion(packagedVersion, version) < 0) {
      unlinkSync(join(root, file.name));
      console.log(`Removed ${file.name}`);
    }
  }
}
