// Starts Vitest from the real path of the project.
// VS Code on Windows can open the folder as "c:\" instead of "C:\"; Vitest then loads
// two copies of itself and fails with "failed to find the current suite".
import { spawnSync } from 'node:child_process';
import { realpathSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = realpathSync.native(fileURLToPath(new URL('..', import.meta.url)));
const vitest = realpathSync.native(`${root}/node_modules/vitest/vitest.mjs`);

const { status } = spawnSync(process.execPath, [vitest, ...process.argv.slice(2)], {
  cwd: root,
  stdio: 'inherit',
});
process.exit(status ?? 1);
