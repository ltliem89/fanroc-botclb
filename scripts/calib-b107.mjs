import { execSync } from 'node:child_process';
execSync(`node_modules/.bin/esbuild src/three/chutePhysics.ts --bundle --format=esm --outfile=.tmp-calib.mjs --log-level=error`, { stdio: 'inherit' });
const { simulateChuteRoll } = await import('../.tmp-calib.mjs');
function mulberry32(seed){let a=seed>>>0;return()=>{a|=0;a=(a+0x6d2b79f5)|0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296;};}
// Lệnh 06 geometry: B 123.2 @8°, cup (-188.5, 200)
const geo06={segmentAMm:81.9,segmentASlopeDeg:12.5,segmentBMm:123.2,segmentBSlopeDeg:8,pivotA:{y:80,z:295},hingeB:{y:0,z:277.3}};
const nom06=simulateChuteRoll({geometry:geo06,cupY:-188.5,cupZ:200});
console.log('L06 nominal:',nom06.outcome,'rim',nom06.rimClearanceMm.toFixed(1));
// Lệnh 07 B=107, seeds khác (robustness): 20261207/20261208 và 1/2
const geo07={segmentAMm:81.9,segmentASlopeDeg:12.5,segmentBMm:107.0,segmentBSlopeDeg:8,pivotA:{y:80,z:295},hingeB:{y:0,z:277.3}};
for (const [s1,s2] of [[20261207,20261208],[1,2],[42,43]]) {
  const r1=mulberry32(s1), r2=mulberry32(s2);
  let p10=0,min10=Infinity;
  for(let i=0;i<10;i++){const r=simulateChuteRoll({geometry:geo07,initialSpeedMps:r1()*0.05,lateralOffsetMm:(r1()*2-1)*10,restitution:0.25+r1()*0.1,floorFrictionDecelMmS2:800+r1()*400});if(r.outcome==='in-cup')p10++;if(r.rimClearanceMm<min10)min10=r.rimClearanceMm;}
  let p50=0,min50=Infinity;
  for(let i=0;i<50;i++){const r=simulateChuteRoll({geometry:geo07,initialSpeedMps:r2()*0.05,lateralOffsetMm:(r2()*2-1)*10,restitution:0.25+r2()*0.1,floorFrictionDecelMmS2:800+r2()*400});if(r.outcome==='in-cup')p50++;if(r.rimClearanceMm<min50)min50=r.rimClearanceMm;}
  console.log(`B107 seeds ${s1}/${s2}: 10l=${p10}/10 (min rim ${min10.toFixed(1)}) 50MC=${p50}/50 (min rim ${min50.toFixed(1)})`);
}
