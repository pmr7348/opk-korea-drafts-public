const fs=require('fs'),path=require('path'); let missing=[],count=0;
function walk(d){for(let e of fs.readdirSync(d,{withFileTypes:true})){let p=path.join(d,e.name);if(e.isDirectory())walk(p);else if(/\.tsx?$/.test(p)){for(let m of fs.readFileSync(p,'utf8').matchAll(/["'](\/media\/[^"'`$]+\.(?:jpg|png|webp))["']/g)){count++;if(!fs.existsSync('public'+m[1]))missing.push({file:p,asset:m[1]});}}}}
for(let d of ['app','components','content'])walk(d); console.log(JSON.stringify({checked:count,missing}));
