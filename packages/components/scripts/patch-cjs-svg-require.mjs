import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const targetFile = path.resolve(process.cwd(), 'dist-cjs/index.js');

const source = readFileSync(targetFile, 'utf8');
const marker = "if (!require.extensions['.svg'])";

if (source.includes(marker)) {
  process.exit(0);
}

const patch = `'use strict';
if (!require.extensions['.svg']) {
  require.extensions['.svg'] = (module, filename) => {
    module.exports = filename;
  };
}
`;

const normalized = source.startsWith("'use strict';")
  ? source.replace("'use strict';", patch.trimEnd())
  : `${patch}${source}`;

writeFileSync(targetFile, normalized, 'utf8');
