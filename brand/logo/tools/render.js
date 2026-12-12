// Renders PNGs from the SVGs with Playwright. Usage (repo root): node brand/logo/tools/render.js brand/logo/tools/jobs.json
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const jobs=JSON.parse(fs.readFileSync(process.argv[2]));const b=await chromium.launch();
for(const j of jobs){const p=await b.newPage({viewport:{width:j.w,height:j.h},deviceScaleFactor:1});
const s=fs.readFileSync(j.src,'utf8');await p.setContent(`<html><body style="margin:0;background:transparent">${s.replace('<svg ',`<svg width="${j.w}" height="${j.h}" preserveAspectRatio="xMidYMid meet" style="display:block" `)}</body></html>`);
await p.screenshot({path:j.out,omitBackground:!j.opaque});await p.close();}
await b.close()})();
