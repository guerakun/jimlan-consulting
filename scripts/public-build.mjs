import { spawnSync } from 'node:child_process';
const result = spawnSync(process.execPath, ['scripts/prepare-content.mjs'], { stdio: 'inherit', env: {...process.env, JIMLAN_BUILD_MODE:'public'} });
process.exit(result.status ?? 1);
