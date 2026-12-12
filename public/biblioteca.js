(()=>{
const sample=$('#sample'),caption=$('#description'),play=$('#play'),tabs=Array.from(document.querySelectorAll('.tabs button'));
let frame=0,playing=!reduced,active=0,seen=true,clock=0,render=null;
function loop(){frame=0;if(playing&&seen&&render){clock+=.016;render();frame=requestAnimationFrame(loop)}}
function controls(){cancelAnimationFrame(frame);play.hidden=active===1||active===2;play.textContent=playing?'Pausar':'Animar';for(let b of sample.querySelectorAll('b'))b.style.animationPlayState=playing?'running':'paused';loop()}
play.onclick=()=>{playing=!playing;controls()};
function light(){
 let el=sample.querySelector('canvas'),gl=el.getContext('webgl',{alpha:false,antialias:false});
 if(!gl)return false;
 let program=gl.createProgram();
 function part(type,src){let sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);gl.attachShader(program,sh)}
 part(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}');
 part(gl.FRAGMENT_SHADER,`precision mediump float;
 uniform float t;uniform vec2 size;uniform vec2 touch;
 void main(){
 vec2 p=(gl_FragCoord.xy-.5*size)/size.y;
 p-=(touch-.5)*.36;
 float v=0.;
 for(int i=0;i<9;i++){
 float f=float(i)*.23;
 float y=p.y-.21*sin(p.x*3.+t+f)-.095*cos(p.x*5.-t*.68+f*.4)+.09;
 v+=.0018/(abs(y)+.003);
 }
 gl_FragColor=vec4(vec3(.03,.042,.04)+v*mix(vec3(.22,.48,1.),vec3(.82,1.,.19),smoothstep(-.45,.44,p.x)),1.);
 }`);
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))return false;
 gl.useProgram(program);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 let a=gl.getAttribLocation(program,'p');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
 let t=gl.getUniformLocation(program,'t'),s=gl.getUniformLocation(program,'size'),m=gl.getUniformLocation(program,'touch'),x=.5,y=.5;
 el.onpointermove=e=>{x=e.offsetX/el.clientWidth;y=1-e.offsetY/el.clientHeight;if(!playing)render()};
 render=()=>{if(el.width!==el.clientWidth||el.height!==el.clientHeight){el.width=el.clientWidth;el.height=el.clientHeight;gl.viewport(0,0,el.width,el.height)}gl.uniform1f(t,clock);gl.uniform2f(s,el.width,el.height);gl.uniform2f(m,x,y);gl.drawArrays(gl.TRIANGLES,0,3)};render();return true
}
function pick(i){
 active=i;render=null;tabs.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
 caption.textContent=['Tipografia cinética · Letras em sequência para títulos de campanha.','Beleza · Página de lançamento com foco no produto.','Desporto · Página de campanha com acesso à coleção.','Luz em WebGL · Move o ponteiro sobre as ondas.'][i];
 if(i===0)sample.innerHTML='<div class="words" aria-label="GoWorld">'+[...'GoWorld.'].map((c,k)=>'<b aria-hidden="true" style="--i:'+k+'">'+c+'</b>').join('')+'</div>';
 if(i===1||i===2){
 let alt=i===2;
 sample.innerHTML='<div class="landing '+(alt?'alt':'')+'"><div><div class="meta" style="color:inherit">Estudo / 0'+i+'</div><h3>'+(alt?'CORRE<br>MAIS.':'Pele ao<br>natural.')+'</h3><button>'+(alt?'Explorar coleção':'Descobrir a fórmula')+' →</button></div><div class="shot"><div class="art" '+art(alt?4:0)+'></div></div></div>';
 sample.querySelector('button').onclick=()=>show('<div class="art" '+art(alt?4:0)+'></div><small>Exemplo de página de produto</small><h2>'+(alt?'Série 01':'Essencial')+'</h2><p>'+(alt?'Escolhe a cor para ver a seleção.':'Um cuidado diário de textura leve. Embalagem de 50 ml.')+'</p>'+(alt?'<label>Cor<select><option>Branco e lima</option><option>Grafite</option></select></label>':'')+'<small>Estudo conceptual · Sem venda</small>')
 }
 if(i===3){sample.innerHTML='<canvas aria-label="Ondas de luz interativas"></canvas>';if(!light()){sample.innerHTML='<div class="words"><b>GWD.</b></div>';caption.textContent='WebGL indisponível. Alternativa em tipografia animada.'}}
 controls()
}
tabs.forEach((b,i)=>b.onclick=()=>pick(i));pick(0);
new IntersectionObserver(([e])=>{seen=e.isIntersecting;controls()}).observe(sample);
let timer;
dialog.addEventListener('close',()=>clearInterval(timer));
$('#reel').onclick=()=>{
 let index=0,run=!reduced;
 show('<div class="film"></div><div class="row filmbar"><button id="roll"></button><small id="shot"></small><button id="advance">Seguinte →</button></div>');
 function scene(){let k=[1,3,0,2,4,5][index];$('.film').innerHTML='<div class="art" '+art(k)+'></div><strong>'+offers[k][0]+'</strong>';$('#shot').textContent='0'+(index+1)+' / 06';$('.film .art').style.animationPlayState=run?'running':'paused';if(!run)$('.film .art').style.animation='none'}
 function next(){index=(index+1)%6;scene()}
 function syncFilm(){clearInterval(timer);$('#roll').textContent=run?'Pausar':'Reproduzir';$('.film .art').style.animationPlayState=run?'running':'paused';if(run)timer=setInterval(next,2000)}
 $('#roll').onclick=()=>{run=!run;syncFilm()};$('#advance').onclick=()=>{next();syncFilm()};scene();syncFilm()
};
})();
