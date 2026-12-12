import { Shell } from '../shell'
export const metadata={title:'Dados e privacidade'}
export default function Privacy(){
 return <Shell><section className="split detail">
 <div><small>Privacidade</small><h1>Os teus <em>dados.</em></h1></div>
 <div><h3>Plano e briefing</h3><p>O navegador prepara os textos localmente. Guardar cria um ficheiro no teu dispositivo. A agência não recebe uma cópia automática. Evita incluir palavras-passe ou dados de clientes.</p>
 <h3>Contacto por email</h3><p>Quando disponível, a opção de email abre o resumo na tua aplicação de correio. Revê o destinatário e o conteúdo antes de enviar.</p>
 <h3>Navegação</h3><p>O alojamento pode registar dados técnicos dos pedidos, como o endereço IP e a página visitada. Ao seguires a ligação para o AtlasClub, passas a navegar nesse site.</p></div>
 </section></Shell>
}
