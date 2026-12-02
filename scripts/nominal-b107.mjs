import { execSync } from 'node:child_process';
execSync(`node_modules/.bin/esbuild src/three/chutePhysics.ts --bundle --format=esm --outfile=.tmp-nom.mjs --log-level=error`, { stdio: 'inherit' });
const { simulateChuteRoll } = await import('../.tmp-nom.mjs');
const geo={segmentAMm:81.9,segmentASlopeDeg:12.5,segmentBMm:107.0,segmentBSlopeDeg:8,pivotA:{y:80,z:295},hingeB:{y:0,z:277.3}};
const r=simulateChuteRoll({geometry:geo});
console.log(JSON.stringify({outcome:r.outcome,tipSpeedMps:+r.tipSpeedMps.toFixed(3),rimClearanceMm:+r.rimClearanceMm.toFixed(1),rimCrossOffsetMm:r.rimCrossOffsetMm,landingOffsetMm:r.landingOffsetMm,settleTimeSec:r.settleTimeSec},null,2));
console.log(r.events.join(' | '));
