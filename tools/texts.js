// Udskriver alle færøske tekster i appen som JSON (bruges til at lave lydfiler).
const fs=require('fs'),vm=require('vm'),path=require('path');
const w={};vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../www/content.js'),'utf8'),{window:w});
const C=w.TOSA,out=new Set();
C.units.forEach(u=>u.L.forEach(l=>l.w.forEach(x=>out.add(x[0]))));
C.stories.forEach(s=>s.s.forEach(x=>out.add(x[0])));
(C.extraAudio||[]).forEach(x=>out.add(x));
process.stdout.write(JSON.stringify([...out]));
