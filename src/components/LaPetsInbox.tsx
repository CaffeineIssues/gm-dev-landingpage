import { AndroidNavigation, PhoneStatusBar } from './AndroidBars';
import { lapets } from '@/content/site';

const queues = [
  ['1', 'Aguardando', '#167bc1'],
  ['2', 'Em atendimento', '#ee8b00'],
  ['1', 'Assistente', '#f47b16'],
  ['224', 'Resolvidas', '#29812e'],
];

// Demo conversations keep customer data out of the public assets.
const chats = [
  ['LM', 'Lia Martins', '13:44', 'Tem horário para o banho', 'do Max no sábado?', 'Loja'],
  ['RF', 'Rafa Freitas', '13:26', 'Equipe: A vacina da Nina', 'ficou para sexta às 9h.', 'Clínica'],
  ['CS', 'Caio Silva', '12:48', 'Queria agendar a consulta', 'do Thor para amanhã.', 'Clínica'],
];

export default function LaPetsInbox() {
  return (
    <svg viewBox="0 0 950 1187" role="img" aria-label={lapets.imageLabel}
      className="mx-auto w-full max-w-[420px] self-end">
      <image href={lapets.image} width="950" height="1187" />
      <defs>
        <clipPath id="lapets-glass">
          <path d="M155 91 L476 34 Q527 26 537 80 L684 851 Q696 910 641 920 L319 979 Q264 990 253 934 L109 160 Q99 101 155 91Z" />
        </clipPath>
        <g id="search" fill="none" stroke="#83848a" strokeWidth="2">
          <circle r="6" /><path d="M4 4l6 6" />
        </g>
      </defs>
      <g clipPath="url(#lapets-glass)">
        <rect width="950" height="1187" fill="white" />
        <g transform="translate(98 101) rotate(-10.5) scale(1.14)" fontSize="15">
          <svg width="385" height="48" viewBox="0 0 402 50">
            <PhoneStatusBar />
          </svg>
          <g transform="translate(0 48)">
            <path d="M22 23h18m-18 5h18m-18 5h18" stroke="black" strokeWidth="2" />
            <g fill="none" stroke="#aaa">
              <rect x="59" y="9" width="268" height="40" rx="8" />
              <rect x="15" y="69" width="310" height="40" rx="4" />
              <rect x="15" y="209" width="358" height="40" rx="4" />
              <rect x="15" y="257" width="358" height="40" rx="4" />
            </g>
            <use href="#search" x="81" y="27" /><use href="#search" x="36" y="87" />
            <text x="101" y="34" fill="#a2a4ae">Buscar conversas</text>
            <text x="57" y="94" fill="#a2a4ae">Buscar nome ou telefone</text>
            <circle cx="362" cy="29" r="16" fill="#fa8118" />
            <text x="357" y="34" fill="white" fontWeight="bold">V</text>
            <rect x="334" y="69" width="40" height="40" rx="7" fill="#00847e" />
            <path d="M345 98V80h18v14h-14zM354 83v8m-4-4h8" fill="none" stroke="white" strokeWidth="2" />
            {queues.map(([count, label, color], i) => (
              <g key={label} transform={`translate(${15 + i * 92} 121)`} fill={color}>
                <rect width="82" height="76" rx="11" stroke="#ddd" fill="white" />
                <circle cx="14" cy="17" r="5" />
                <text x="9" y="42" fontWeight="bold" fontSize="17">{count}</text>
                <text x="8" y="60" fontSize="10">{label.split(' ')[0]}</text>
                {i === 1 && <text x="8" y="71" fontSize="10">atendimento</text>}
              </g>
            ))}
            <path d="M29 221h10l8 9-7 7-11-10z" fill="none" stroke="#666" strokeWidth="2" />
            <text x="56" y="235" fontSize="17">Todos os setores</text>
            <path d="M337 226h12l-6 6z" fill="#666" />
            <text x="29" y="282">dd / mm / aaaa　 →　 dd / mm / aaaa</text>
            <text x="42" y="328" fill="#00847e">Todas</text>
            <text x="141" y="328">Não lidas</text>
            <circle cx="227" cy="323" r="11" fill="#d72d30" />
            <text x="223" y="328" fill="white">4</text>
            <text x="293" y="328">Fixadas</text>
            <path d="M15 340h98" stroke="#00847e" strokeWidth="3" />
            {chats.map(([initials, name, time, first, second, team], i) => (
              <g key={initials} transform={`translate(0 ${342 + i * 118})`}>
                <path d="M0 0h385" stroke="#ddd" />
                <circle cx="41" cy="34" r="22" fill="#e0efef" />
                <text x="41" y="39" textAnchor="middle" fill="#00847e" fontWeight="bold">{initials}</text>
                <circle cx="57" cy="49" r="8" stroke="white" fill="#20bc54" />
                <text x="75" y="30" fontWeight="bold" fontSize="16">{name}</text>
                <g fill="#636779">
                  <text x="339" y="29" fontSize="13">{time}</text>
                  <text x="75" y="55">{first}</text>
                  <text x="75" y="75">{second}</text>
                  <text x="260" y="103" fontSize="12">(85) 9••••-••••</text>
                </g>
                <circle cx="358" cy="50" r="10" fill="#29812e" />
                <text x="355" y="54" fontSize="11" fill="white">2</text>
                <rect x="75" y="88" width="96" height="20" rx="8" fill={queues[i][2]} />
                <text x="123" y="102" textAnchor="middle" fontSize="11" fill="white">{queues[i][1]}</text>
                <rect x="175" y="88" width="49" height="20" rx="8" fill="#e5efff" />
                <text x="200" y="102" textAnchor="middle" fontSize="11" fill="#167bc1">{team}</text>
              </g>
            ))}
          </g>
          <svg y="746" width="385" height="46" viewBox="0 0 402 48">
            <AndroidNavigation />
          </svg>
        </g>
      </g>
    </svg>
  );
}
