export const catalog = [
  {id:'identidade', name:'Kit de identidade', description:'12 modelos editáveis para organizar e apresentar uma marca.', image:'/assets/p0.webp'},
  {id:'reels', name:'Guiões para Reels', description:'20 guiões com abertura, plano de imagens e chamada à ação.', image:'/assets/p3.webp'},
  {id:'margem', name:'Calculadora de margem', description:'Uma folha de cálculo para custos, portes, comissões e publicidade.', image:'/assets/p4.webp'}
].map(product => ({...product, status:'coming_soon' as const}))
