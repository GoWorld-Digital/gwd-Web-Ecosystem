import { Shell } from '../shell'
import { catalog } from '../../lib/catalog'
export const metadata={title:'Área de demonstração',robots:{index:false}}
export default async function Page({searchParams}:{searchParams:Promise<{produto?:string}>}){
 const {produto}=await searchParams
 const product=catalog.find(item=>item.id===produto)
 return <Shell><section className="split"><div><small>Prévia pública · Sem conta</small>
 <h2>O teu <em>espaço.</em></h2>
 <p>Explora a organização prevista para os teus recursos e planos. Esta demonstração não guarda dados, compras ou consultas.</p>
 <a href="/consultoria" className="pill fill">Criar um plano →</a></div>
 <div className="panel"><small>Recursos / Catálogo</small>
 {product ? <><img src={product.image} alt="" className="still"/><h3>{product.name}</h3><p>{product.description} Em preparação.</p></>:<p>Seleciona um produto no Market para ver a sua ficha aqui.</p>}
 <a href="/market">Explorar o catálogo →</a></div></section></Shell>
}
