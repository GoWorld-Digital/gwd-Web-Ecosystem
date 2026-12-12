import { Shell } from '../shell'
import Brief from './brief'
export const metadata = {title:'Preparar um projeto'}
export default async function Project({searchParams}:{searchParams:Promise<{servico?:string,lang?:string}>}){
 const {servico,lang}=await searchParams
 const contact=process.env.GWD_CONTACT_EMAIL?.trim() || ''
 return <Shell><Brief english={lang==='en'} initial={servico} email={/^[a-z0-9._+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(contact)?contact:''}/></Shell>
}
