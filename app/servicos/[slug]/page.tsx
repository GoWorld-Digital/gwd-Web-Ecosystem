import { notFound } from 'next/navigation'
import { Shell } from '../../shell'
import { services } from '../../../lib/services'

type Props = {params: Promise<{slug:string}>}
export const dynamicParams = false
export function generateStaticParams(){return services.map(([slug])=>({slug}))}
async function lookup({params}:Props){
 const {slug}=await params
 const index=services.findIndex(s=>s[0]===slug)
 if(index<0) notFound()
 return {index, service:services[index]}
}
export async function generateMetadata(props:Props){
 const {service}=await lookup(props)
 return {title:service[1],description:service[3]}
}
export default async function Service(props:Props){
 const {index,service:[,title,question,process,delivery,start]}=await lookup(props)
 const next=services[(index+1)%services.length]
 return <Shell><section className="split detail">
  <div><a href="/#services">← Serviços / 0{index+1}</a>
   <h1>{title}</h1><img className="still" src={'/assets/p'+index+'.webp'} alt=""/>
   <small>Estudo visual gerado com IA</small></div>
  <div><h2>{question}</h2><p>{process}</p>
   <h3>O que podemos entregar</h3><p>{delivery}</p>
   <h3>Para começar</h3><p>{start}</p>
   <a className="pill fill" href={'/projeto?servico='+index}>Preparar projeto →</a>
   <p><a href={'/servicos/'+next[0]}>A seguir · {next[1]} →</a></p>
  </div></section></Shell>
}
