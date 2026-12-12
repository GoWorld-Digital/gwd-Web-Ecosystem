
const $=s=>document.querySelector(s),menu=$('#menu'),nav=$('#nav');
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'));nav.onclick=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded',false)};
const offers=[
['Identidade de marca','Definimos o posicionamento e traduzimos a proposta da marca em logótipo, paleta, tipografia, embalagem e guia de utilização.'],
['Filme e produção','Do guião ao corte final. Planeamos cenas, captação e montagem de um filme principal e versões curtas legendadas para redes sociais.'],
['Websites e landing pages','Auditamos a página atual, desenhamos a navegação e construímos um site responsivo com chamadas à ação, SEO técnico e testes de formulário.'],
['Campanhas e leads','Criamos anúncios e uma página de captação com a mesma promessa. Definimos critérios para medir pedidos qualificados e comparar criativos.'],
['Comércio digital','Projetamos a experiência de compra desde o catálogo até à confirmação da encomenda, com testes de checkout e revisão da margem por canal.'],
['3D e motion design','Planeamos a iluminação, os materiais e a animação de um produto. Entregamos sequências para campanhas e uma versão leve para o site.']];
const art=i=>'style="--image:url(assets/p'+i+'.webp)"', stage=$('.stage'),dialog=$('dialog'),content=$('#content');
function consult(i){$('#agent').selectedIndex=i;$('#plan').replaceChildren();location.hash='office';$('#agent').focus({preventScroll:true})}
function show(html){content.innerHTML=html;if(!dialog.open)dialog.showModal()}
$('#closeD').onclick=()=>dialog.close();
function service(i){show('<div class="art" '+art(i)+'></div><small>Serviço / 0'+(i+1)+'</small><h2>'+offers[i][0]+'</h2><p>'+offers[i][1]+'</p><button class="pill fill" id="go">Preparar plano ↗</button>');$('#go').onclick=()=>{dialog.close();consult([1,1,0,1,2,0][i])}}
let at=0,start=null,ignore=false;
const tiles=offers.map(([n],i)=>{let b=document.createElement('button');b.innerHTML='<span>'+n+'</span> ↗';b.onclick=()=>service(i);$('.list').append(b);stage.insertAdjacentHTML('beforeend','<button class="tile art" aria-label="'+n+'"><img draggable="false" width="508" height="508" alt="" src="assets/p'+i+'.webp"></button>');let t=stage.lastChild;t.onclick=()=>{if(!ignore)i===at?service(i):turn(target+(i-at+9)%6-3)};return t});
let position=0,target=0,moving=0,lastX=0,velocity=0,lastTick=0;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function paintOrbit(){
 const width=stage.clientWidth,radius=Math.min(width*.365,565),rise=Math.min(width*.10,148);
 tiles.forEach((tile,i)=>{
 const a=(i-position)*Math.PI/3,d=(1+Math.cos(a))/2;
 const x=radius*Math.sin(a)*(1+.21*Math.cos(a)),y=rise*(2*d-1);
 tile.style.transform='translate(-50%,-50%) translate3d('+x+'px,'+y+'px,'+(-225*(1-d))+'px) scale('+(.57+.43*d)+')';
 tile.style.zIndex=String(Math.round(100*d));tile.style.filter='brightness('+(.43+.57*d)+')';tile.tabIndex=i===at?0:-1
 })
}
function settle(){
 position+=(target-position)*.14;
 if(Math.abs(target-position)<.002){position=target;moving=0}else moving=requestAnimationFrame(settle);
 paintOrbit()
}
function turn(n){
 target=n;at=((n%6)+6)%6;$('#name').textContent='0'+(at+1)+' / '+offers[at][0];
 if(reduced)position=target;
 if(!moving)settle()
}
turn(0);window.addEventListener('resize',paintOrbit);
if(!reduced&&'IntersectionObserver' in window){stage.classList.add('assemble');new IntersectionObserver(([e],o)=>{if(e.isIntersecting){stage.classList.remove('assemble');o.disconnect()}},{threshold:.14}).observe(stage)}
$('#prev').onclick=()=>turn(target-1);$('#next').onclick=()=>turn(target+1);$('#more').onclick=()=>service(at);
stage.onpointerdown=e=>{start=lastX=e.clientX;velocity=0;lastTick=e.timeStamp;ignore=false;cancelAnimationFrame(moving);moving=0};
window.addEventListener('pointermove',e=>{
 if(start===null)return;
 if(Math.abs(e.clientX-start)>6)ignore=true;
 if(ignore){let dx=(lastX-e.clientX)/Math.max(100,stage.clientWidth*.245);position+=dx;velocity=dx/Math.max(10,e.timeStamp-lastTick);lastX=e.clientX;lastTick=e.timeStamp;paintOrbit()}
});
function release(e){if(start===null)return;start=null;turn(ignore?Math.round(position+Math.max(-1,Math.min(1,velocity*110))*Math.exp(-(e.timeStamp-lastTick)/80)):target);setTimeout(()=>ignore=false,200)}
window.addEventListener('pointerup',release);stage.onpointercancel=release;
$('#studio').onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();turn(target+(e.key==='ArrowLeft'?-1:1));tiles[at].focus({preventScroll:true})}};
const products=[['Kit de identidade','12 modelos editáveis para apresentar uma marca e organizar o seu guia visual.',0],['Guiões para Reels','20 guiões com abertura, plano de imagens e chamada à ação.',3],['Calculadora de margem','Folha de cálculo com custos de produto, portes, comissões e publicidade.',4]];
products.forEach(([n,d,i])=>{
 const b=document.createElement('button');
 b.innerHTML='<div class="art" '+art(i)+'></div><strong>'+n+'</strong><span>Ver conteúdo ↗</span>';
 $('.products').append(b);
 b.onclick=()=>show('<div class="art" '+art(i)+'></div><small>Market · Em preparação</small><h2>'+n+'</h2><p>'+d+'</p><p>Este produto ainda não está à venda.</p>');
});
$('#audit').onclick=()=>{consult(2);$('#goal').selectedIndex=1};
$('#brief').oninput=()=>$('#plan').replaceChildren();
$('#brief').onsubmit=e=>{e.preventDefault();let a=$('#agent').selectedIndex,g=$('#goal').selectedIndex,p=$('#plan');
let steps=[['Percorre a página num telemóvel e regista os passos até à ação principal.','Cria uma versão com uma única ação visível no primeiro ecrã.'],['Revê as últimas dez publicações e agrupa-as por tema e formato.','Publica dois vídeos sobre o mesmo tema com aberturas diferentes.'],['Simula uma compra e regista os custos que aparecem depois de adicionar o produto.','Testa uma página com entrega, devolução e preço total junto ao botão.']][a];
p.innerHTML='<strong></strong><ol><li>Dias 1–2 · '+steps[0]+'</li><li>Dias 3–5 · '+steps[1]+' '+['Encaminha para um pedido de orçamento.','Liga diretamente ao produto.','Facilita a partilha.'][g]+'</li><li>Dias 6–7 · Compara '+['pedidos qualificados por visita','compras por visita','visitas de novos públicos'][g]+' com a semana anterior. Se houver poucos dados, prolonga o teste.</li></ol><button type="button" class="pill">Guardar plano ↓</button>';p.firstChild.textContent='Plano de ação · '+($('#address').value||$('#agent').value);p.querySelector('button').onclick=()=>{let l=document.createElement('a');l.href=URL.createObjectURL(new Blob([p.firstChild.textContent+'\n'+Array.from(p.querySelectorAll('li'),el=>el.textContent).join('\n')],{type:'text/plain'}));l.download='Plano-GWD.txt';l.click();setTimeout(()=>URL.revokeObjectURL(l.href),1000)}};

document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.focus()}});
