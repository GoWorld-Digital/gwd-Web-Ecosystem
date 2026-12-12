'use client'
import Script from 'next/script'
import { useState } from 'react'
export default function Experience() {
 const [ready,setReady]=useState(false)
 return <>
 <Script src="/studio.js" onReady={()=>setReady(true)}/>
 {ready && <><Script src="/ascii.js"/><Script src="/biblioteca.js"/></>}
 </>
}
