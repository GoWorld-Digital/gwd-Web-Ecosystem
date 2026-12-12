import type { ReactNode } from 'react'
export function Shell({children}:{children:ReactNode}) {
 return <>
 <header className="wrap"><a className="brand" href="/"><img src="/assets/g.webp" alt="GoWorld.Digital"/><span aria-hidden="true">GoWorld.Digital</span></a>
 <a href="/market">Market</a><a href="/consultoria">Consultoria</a><a href="/projeto">Iniciar projeto →</a></header>
 <main>{children}</main>
 <footer><a href="/">← Voltar ao estúdio</a><small>GoWorld.Digital</small><a href="/#faq">Perguntas frequentes</a><a href="/privacidade">Privacidade</a></footer>
 </>
}
