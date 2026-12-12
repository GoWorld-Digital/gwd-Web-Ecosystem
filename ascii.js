
(()=>{
const c=$('canvas'),ctx=c.getContext('2d'),pause=$('#pause'),{sin,cos,PI}=Math;
let w,h,dpr,last=0,time=0,mx=0,my=0,tx=0,ty=0,burst=-2,visible=true,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,raf=0;
const points=[],letters='..:+*=ox%#@';
function path(t){return [sin(t)+2*sin(2*t),cos(t)-2*cos(2*t),-sin(3*t)]}
for(let i=0;i<380;i++){
 let t=2*PI*i/380,[x,y,z]=path(t),[a,b,d]=path(t+.001);a-=x;b-=y;d-=z;
 let l=Math.hypot(a,b,d);a/=l;b/=l;d/=l;
 let m=Math.hypot(a,b),u=b/m,v=-a/m;
 for(let j=0;j<44;j++){let r=PI*2*j/44+.5*t,X=u*cos(r)-d*v*sin(r),Y=v*cos(r)+d*u*sin(r),Z=-m*sin(r);points.push([x+.57*X,y+.57*Y,z+.57*Z,X,Y,Z,t,j])}
}
function draw(){
 ctx.clearRect(0,0,w,h);let size=Math.min(w,h),s=size*.136,cx=w*.52,cy=h*.47;
 let g=ctx.createRadialGradient(cx,cy,0,cx,cy,size*.52);g.addColorStop(0,'#496c2644');g.addColorStop(1,'#0a0c0b00');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
 let spin=time*.23+mx*.9,tilt=.42*sin(time*.5)+my*.85,ct=cos(tilt),st=sin(tilt),cs=cos(spin),ss=sin(spin),age=time-burst;
 let unit=Math.max(4,size/118),cols=Math.ceil(w/unit),rows=Math.ceil(h/unit),depth=new Float32Array(cols*rows).fill(-100),lum=new Float32Array(cols*rows);
 for(let [x,y,z,a,b,d,t,j] of points){
 let k=1+.18*Math.exp(-age*2)*sin(age*9-t*2),Y=y*ct-z*st,Z=y*st+z*ct,zoom=11/(11-Z);
 let X=x*cs-Y*ss,U=x*ss+Y*cs;
 let px=Math.round((cx+X*s*k*zoom)/unit),py=Math.round((cy+U*s*k*zoom)/unit);
 if(px<0||py<0||px>=cols||py>=rows)continue;
 let ix=py*cols+px;if(Z<=depth[ix])continue;depth[ix]=Z;
 let light=.54*(d*ct+b*st)-.48*(b*ct-d*st)+.23*a;
 lum[ix]=Math.min(1,Math.max(.05,.34+light*.63+Z*.08+.27*Math.pow(Math.abs(cos(t*3-time*1.4)),24)+.4*Math.exp(-age*2)))
 }
 ctx.font='bold '+Math.ceil(unit*1.3)+'px monospace';ctx.textAlign='center';
 const colors=['#33401a','#586c26','#7e9a30','#98c731','#a9dc30','#bdee42','#d1ff53','#e3ff88','#efffc7','#f5ffdd','#ffffff'];
 for(let q=0;q<depth.length;q++)if(depth[q]>-90){let n=Math.floor(lum[q]*10);ctx.fillStyle=colors[n];ctx.fillText(letters[n],(q%cols)*unit,Math.floor(q/cols)*unit)}
 for(let j=0;j<14;j++){
 let t=(time*.28+j/14)%1;
 for(let k=0;k<28;k++){let f=t-k*.008;if(f<0)break;
 let x=cx+s*(3.7*cos(2*PI*f)),y=cy+s*(1.35*sin(2*PI*f)-1.8*cos(2*PI*f)+sin(j*27)*.37);
 if(sin(f*2*PI)<0&&Math.hypot(x-cx,y-cy)<s*3)continue;
 ctx.globalAlpha=(1-k/28)*.72;ctx.fillStyle=j%3?'#edffad':'#ceff42';ctx.fillText('10+/*'[k%5],x,y)
 }}ctx.globalAlpha=1
}
function tick(now){raf=0;if(paused||!visible)return;if(now-last>32){time+=Math.min(.06,(now-last)/1000);last=now;mx+=(tx-mx)*.085;my+=(ty-my)*.085;draw()}raf=requestAnimationFrame(tick)}
function sync(){pause.textContent=paused?'▷ Animar escultura':'Ⅱ Pausar movimento';if(!raf&&!paused&&visible)raf=requestAnimationFrame(tick)}
pause.onclick=()=>{paused=!paused;sync()};
c.onpointermove=e=>{tx=e.offsetX/w-.5;ty=e.offsetY/h-.5};c.onpointerleave=()=>tx=ty=0;c.onpointerdown=()=>{burst=time};
function resize(){w=c.clientWidth;h=c.clientHeight;dpr=Math.min(devicePixelRatio,1.6);c.width=w*dpr;c.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);draw()}
resize();window.addEventListener('resize',resize);new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(c);sync();
})();
