const fs=require('fs'),assert=require('assert'),vm=require('vm'),html=fs.readFileSync('index.html','utf8'),map={};
function obj(){return {addEventListener(){},setAttribute(){},querySelectorAll(){return []},style:{},dataset:{},classList:{add(){},remove(){}},append(b){(this.items??=[]).push(b)},focus(){},replaceChildren(){},insertAdjacentHTML(){this.lastChild=obj()},close(){this.open=false},showModal(){this.open=true},firstChild:{},querySelector:q=>get(q),clientWidth:700,clientHeight:690,selectedIndex:0,getContext:()=>ctx}}
let count=0;
const ctx={clearRect(){},setTransform(){},createRadialGradient(){return {addColorStop(){}}},fillRect(){},fillText(l,x,y){assert(l&&isFinite(x+y));count++}}
function get(q){return map[q]??=obj()}
Object.assign(global,{document:{addEventListener(){},querySelectorAll:()=>Array.from({length:4},(_,i)=>get("tab"+i)),querySelector:get,createElement:obj},window:{addEventListener(){}},location:{},devicePixelRatio:1,requestAnimationFrame:()=>1,cancelAnimationFrame(){},IntersectionObserver:class{observe(){}},matchMedia:()=>({matches:false}),assert})
for(let src of ['studio.js','ascii.js','biblioteca.js'])vm.runInThisContext(fs.readFileSync(src,'utf8'));
vm.runInThisContext(`
assert.equal(tiles.length,6);for(let i=0;i<6;i++){$('#next').onclick();$('#more').onclick();assert(dialog.open);$('#go').onclick();assert(!dialog.open)}assert.equal(at,0);
for(let a=0;a<3;a++)for(let g=0;g<3;g++){$('#agent').selectedIndex=a;$('#goal').selectedIndex=g;$('#brief').onsubmit({preventDefault(){}});assert($('#plan').innerHTML.includes('Dias 6'))}
$('#pause').onclick();assert($('#pause').textContent.includes('Animar'))
`);console.log('draw calls',count);assert(count>500)
for(let b of get('.products').items){b.onclick();assert(get('#content').innerHTML.includes('não está à venda'))}
for(let i=0;i<3;i++)get('tab'+i).onclick()
get('#reel').onclick();get('#advance').onclick();get('#roll').onclick();assert(get('#shot').textContent.includes('02'))
vm.runInThisContext("for(let i=0;i<100;i++){turn(i);for(let j=0;j<90;j++)settle();assert.equal(at,i%6);assert(!tiles.some(x=>x.style.transform.includes('NaN')))}")

for(let file of ['index.html','en.html']){
 const page=fs.readFileSync(file,'utf8');
 for(let [,url] of page.matchAll(/(?:href|src)="(.*?)"/g)){
 const [path,anchor]=url.split('#');assert(fs.existsSync(path||file),url);
 if(anchor)assert(fs.readFileSync(path||file,'utf8').includes('id="'+anchor+'"'),anchor);
 }
}
for(let n=0;n<6;n++)assert.equal(fs.readFileSync('assets/p'+n+'.webp').toString('ascii',8,12),'WEBP');
console.log('V1 smoke OK')
