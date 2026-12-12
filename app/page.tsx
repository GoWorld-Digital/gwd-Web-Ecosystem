import { services } from '../lib/services'
import Experience from './experience'
import { catalog } from '../lib/catalog'
export const metadata={alternates:{languages:{pt:'/',en:'/en.html'}}}
export default function Home(){return <>
<a className="skip" href="#studio">Saltar para o estúdio</a>
<header><a className="brand" href="#home"><img alt="GoWorld.Digital" src="/assets/g.webp"/><span aria-hidden="true">GoWorld.Digital</span></a><nav id="nav"><a href="#studio">Estúdio</a><a href="#services">Serviços</a><a href="#library">Biblioteca</a><a href="/market">Market</a><a href="/consultoria">Consultoria</a><a href="#commerce">Comércio digital</a><a href="#campus">Comunidade</a><a href="/en.html" lang="en">EN</a></nav><a className="pill" href="/projeto">Iniciar projeto →</a><button id="menu" aria-expanded="false" aria-controls="nav">Menu</button></header>
<main><noscript>Ativa JavaScript para ver a galeria e gerar um plano. Os serviços incluem identidade visual, produção de filmes, websites, campanhas, comércio digital e animação 3D.</noscript>
<section id="home">
<div className="intro"><small>GoWorld.Digital &nbsp; / &nbsp; Agência de marketing digital</small><h1>Marcas em<br/><em>movimento.</em></h1><p>Desenhamos marcas, criamos campanhas e construímos sites e lojas. Começamos por uma pergunta. O que deve acontecer depois do primeiro clique?</p><a className="pill fill" href="#studio">Ver trabalhos <span>↓</span></a><button className="reel" id="reel">▷ Ver showreel · 12 s</button></div><canvas aria-label="Escultura 3D de caracteres que reage ao movimento e ao toque"></canvas>
<div className="rail meta"><span>01 / Escultura ASCII · Interage com a forma</span><button id="pause">Ⅱ Pausar movimento</button></div></section>
<section id="studio"><small>02 / Estúdio · Estudos visuais</small><h2>Seis formas de <em>criar.</em></h2>
<div className="stage" role="group" aria-label="Carrossel de serviços"></div>
<div className="row center"><button className="round" id="prev" aria-label="Anterior">←</button>
<div className="caption" aria-live="polite"><h3 id="name"></h3><button id="more">Ver serviço →</button></div><button className="round" id="next" aria-label="Seguinte">→</button></div>
<div className="meta">Arrasta ou usa as setas · Imagens conceptuais criadas com IA</div></section>
<section className="split" id="services">
<div><small>03 / Serviços</small><h2>O que queres<br/><em>lançar?</em></h2><p>Começa pelo que a tua empresa precisa. Seleciona uma área para conhecer o processo e os materiais que podemos preparar.</p>
<div className="routes">{services.map(([slug,name])=><a key={slug} href={'/servicos/'+slug}>{name} ↗</a>)}</div></div>
<div className="list"></div></section>
<section className="split launch"><div><small>Projetos web</small><h2>Por onde <em>começar?</em></h2>
<p>Do primeiro diagnóstico à entrega, definimos contigo o objetivo, o conteúdo e como avaliar o resultado.</p></div>
<div>{[['Diagnosticar',6,'Revemos o site no telemóvel e entregamos uma lista de melhorias por prioridade.'],['Lançar',2,'Criamos uma página para uma oferta ou um site completo para apresentar a empresa.'],['Modernizar',7,'Reorganizamos o conteúdo e planeamos a migração dos endereços antes de mudar o design.']].map(([name,id,desc])=><article key={id}><a href={'/projeto?servico='+id}>{name} →</a><p>{desc}</p></article>)}</div></section>
<section id="library"><small>Biblioteca GWD / Experiências</small><h2>Design em <em>movimento.</em></h2>
<div className="tabs" role="group" aria-label="Exemplos"><button className="pill">Animação</button><button className="pill">Landing · Beleza</button><button className="pill">Landing · Desporto</button><button className="pill">Shader</button></div>
<div id="sample"></div>
<div id="libnote" className="row"><p id="description" aria-live="polite"></p><button id="play"></button></div></section>
<section id="market"><small>04 / Market · Em preparação</small><h2>Do estúdio para ti.</h2><p>Explora produtos digitais para usar na tua marca. Estamos a preparar o catálogo. Consulta o conteúdo previsto para cada produto.</p>
<div className="products">{catalog.map(item=><a key={item.id} href={'/area?produto='+item.id}><img alt="" className="still" src={item.image} width="508" height="508"/><strong>{item.name}</strong><span>Ver ficha →</span></a>)}</div></section>
<section className="split" id="office">
<div><small>05 / Escritório de consultoria</small><h2>Onde está<br/>o <em>bloqueio?</em></h2><p>Escolhe uma área e um objetivo. Guarda um plano de sete dias com tarefas para testar e uma métrica para acompanhar.</p><small>Guia automático · Sem análise de sites ou envio dos teus dados</small></div><form className="panel" id="brief"><label>Área de trabalho<select id="agent"><option>Web · Experiência e conversão</option><option>Social · Conteúdo e alcance</option><option>Comércio · Loja e checkout</option></select></label><label>Nome do projeto (opcional)<input id="address" maxLength={100} placeholder="O meu projeto"/></label><label>Objetivo<select id="goal"><option>Receber mais contactos</option><option>Gerar vendas</option><option>Aumentar a visibilidade</option></select></label><button className="pill fill">Gerar plano →</button>
<div id="plan" aria-live="polite"></div></form></section>
<section className="split" id="commerce">
<div><small>06 / Comércio digital</small><h2>Da montra<br/>ao <em>checkout.</em></h2><p>Já tens uma loja ou vais vender pela primeira vez? Escolhe a etapa em que precisas de apoio.</p><button className="pill" id="audit">Criar plano para loja →</button></div>
<div><details open><summary>01 &nbsp; Lançar uma loja</summary><p>Organizamos o catálogo, desenhamos páginas de produto, definimos variantes e testamos a compra em telemóvel, incluindo portes e confirmação.</p></details><details><summary>02 &nbsp; Vender em marketplaces</summary><p>Selecionamos canais por público e margem. Preparamos títulos, fotografia, descrições e regras de sincronização de stock.</p></details><details><summary>03 &nbsp; Atrair compradores</summary><p>Ligamos cada criativo a uma oferta e a uma página específica. Testamos mensagens e comparamos o custo por compra com a margem disponível.</p></details><details><summary>04 &nbsp; Recuperar carrinhos</summary><p>Mapeamos desistências, custos inesperados e erros. Planeamos recuperação com consentimento e acompanhamento pós-venda.</p></details></div></section><section className="split" id="faq"><h2>Antes de <em>começar.</em></h2>
<div><details><summary>Posso começar sem um briefing?</summary><p>Sim. No <a href="/consultoria">guia de consultoria</a> podes escolher um objetivo e guardar um plano de sete dias para organizar as ideias.</p></details>
<details><summary>Como se define o orçamento?</summary><p>Depende das entregas, dos materiais disponíveis e do prazo. Para um site, por exemplo, indica o número de páginas e se os textos e fotografias já estão prontos.</p></details>
<details><summary>Guardar o resumo envia o pedido?</summary><p>O ficheiro fica contigo. Se a opção de email estiver disponível, abre a mensagem e confirma o envio na tua aplicação de correio.</p></details></div></section>
<section id="campus" className="split"><div><small>Comunidade e formação / AtlasClub</small><h2>Aprende. Cria.<br/><em>Vende. Cresce.</em></h2></div>
<div><h3>Aprende com a comunidade</h3><p>O AtlasClub reúne a comunidade, a Atlas Academy e os projetos do ecossistema. Explora cursos e acompanha experiências de inteligência artificial aplicada a negócios.</p><a className="pill" href="https://club.atlashub.si/" rel="noreferrer">Visitar AtlasClub →</a></div></section>
<section className="split"><div><small>Sobre a GoWorld.Digital</small><h2>Vamos <em>criar?</em></h2></div><div><p>Somos a agência digital do ecossistema AtlasHub. Reunimos design, produção e engenharia para transformar uma ideia numa campanha, num site ou numa loja.</p><a className="pill fill" href="/projeto">Preparar o projeto →</a></div></section></main>
<footer><a href="#home" className="brand">GoWorld<i>.</i>Digital</a><small>© GoWorld.Digital</small><a href="#home">Voltar ao topo ↑</a><a href="/#faq">Perguntas frequentes</a><a href="/privacidade">Privacidade</a></footer>
<dialog aria-label="Detalhes"><button className="round" aria-label="Fechar" id="closeD">×</button>
<div id="content"></div></dialog>
<Experience/></>}
