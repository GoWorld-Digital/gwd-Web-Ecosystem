'use client'
import {useState} from 'react'

const offers=[
 ['Identidade visual','Brand identity'],
 ['Filme e produção','Film production'],
 ['Website ou landing page','Website or landing page'],
 ['Campanhas e contactos','Campaigns and leads'],
 ['Comércio digital','E-commerce'],
 ['3D e animação','3D and motion'],
 ['Diagnóstico de site','Website review'],
 ['Modernização de site','Website redesign']
]
export default function Brief({initial,english,email}:{initial?:string,english:boolean,email:string}){
 const t=(pt:string,en:string)=>english?en:pt
 const [service,setService]=useState(initial && /^[0-7]$/.test(initial)?initial:'2')
 const [goal,setGoal]=useState('')
 const [deadline,setDeadline]=useState('')
 const [ready,setReady]=useState(false)
 const title=offers[Number(service)][english?1:0]
 const summary=[title,goal.trim(),deadline.trim()].filter(Boolean).join('\n\n')
 function download(){
  const link=document.createElement('a')
  link.href=URL.createObjectURL(new Blob([summary],{type:'text/plain;charset=utf-8'}))
  link.download='GWD-brief.txt'
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),1000)
 }
 return <section className="split" lang={t('pt','en')}>
  <div><small>GoWorld.Digital / Studio</small>
  <h2>{t('O teu projeto','Your project')}<br/><em>{t('em três passos.','in three steps.')}</em></h2>
  <p>{t('Escolhe o serviço, descreve o resultado e indica um prazo. Guarda o resumo para discutir com a equipa.','Choose a service, describe the outcome and add a timeline. Save the brief to discuss with your team.')}</p>
  <small>{t('Preparação local · Sem envio automático','Local draft · No automatic submission')}</small></div>
  <div className="panel"><form onChange={()=>setReady(false)} onSubmit={e=>{e.preventDefault();setReady(true)}}>
  <label>{t('01 · Serviço','01 · Service')}<select value={service} onChange={e=>setService(e.target.value)}>{offers.map((o,i)=><option key={i} value={i}>{o[english?1:0]}</option>)}</select></label>
  <label>{t('02 · Resultado esperado','02 · Desired result')}<textarea required maxLength={800} rows={5} placeholder={t('Ex. Receber pedidos de orçamento a partir do telemóvel.','E.g. Get more quote requests from mobile visitors.')} value={goal} onChange={e=>setGoal(e.target.value)}/></label>
  <label>{t('03 · Prazo ou data de lançamento (opcional)','03 · Timeline or launch date (optional)')}<input maxLength={80} value={deadline} onChange={e=>setDeadline(e.target.value)}/></label>
  <button disabled={!goal.trim()} className="pill fill">{t('Rever resumo','Review brief')} →</button></form>
  <div aria-live="polite">{ready&&<><p style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere'}}>{summary}</p>
  <button className="pill" onClick={download}>{t('Guardar ficheiro','Download brief')} ↓</button>
  {email&&<p><a href={'mailto:'+email+'?subject='+encodeURIComponent('GWD — '+title)+'&body='+encodeURIComponent(summary)}>{t('Abrir no email','Open email app')} → {email}</a></p>}</>}</div></div>
 </section>
}
