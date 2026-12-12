import { Shell } from '../shell'
export const metadata={title:'Consultoria'}
export default function Page(){
 return <Shell><section><small>Escritório de consultoria</small><h1>Uma semana.<br/><em>Um objetivo.</em></h1>
 <p>Escolhe uma área e gera um plano de sete dias. O guia usa regras locais e não visita o teu site nem as tuas redes sociais.</p>
 <div className="list">{['Web e conversão','Redes sociais','Comércio digital'].map((label,i)=>
 <a className="topic" key={label} href={'/?area='+i+'#office'}>{label} <span>→</span></a>)}</div></section></Shell>
}
