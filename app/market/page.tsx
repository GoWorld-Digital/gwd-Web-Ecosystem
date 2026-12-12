import { Shell } from '../shell'
import { catalog } from '../../lib/catalog'
export const metadata = {title:'Market'}
export default function Page(){
 return <Shell><section id="market"><small>Market / Catálogo em preparação</small>
 <h1>Do estúdio <em style={{color:'#455316'}}>para ti.</em></h1>
 <p>Conhece os primeiros recursos digitais em desenvolvimento. As vendas ainda estão fechadas.</p>
 <div className="products">{catalog.map(item=><article key={item.id}>
 <img className="still" src={item.image} alt="" width="508" height="508"/>
 <h3>{item.name}</h3><p>{item.description}</p>
 <a href={'/area?produto='+item.id}>Ver na área de demonstração →</a></article>)}</div>
 </section></Shell>
}
