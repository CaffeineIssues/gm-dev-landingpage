import { splitCase } from '@/content/site';

type Screen = (typeof splitCase.screens)[number];

// Keep the real satellite imagery and well diagram. Typeset the surrounding
// interface at the display's pixel density instead of shrinking raster text.
export default function DrillingPreview({ src, alt, crop }: Screen) {
  const map = src === splitCase.screens[0].src;
  return (
    <svg viewBox={map ? '0 0 402 874' : '0 0 360 783'} role="img" aria-label={alt}
      className="block w-full font-display" fontSize="16" fontWeight="500" fill="#171726">
      {map ? (
        <>
          <path d="M0 63H402M0 116H402" stroke="#ddd" />
          <g stroke="#d8d8de" fill="white">
            <rect x="20" y="14" width="36" height="36" rx="8" />
            <rect x="266" y="14" width="36" height="36" rx="18" />
            <rect x="310" y="14" width="68" height="36" rx="18" />
            <rect x="47" y="123" width="233" height="44" rx="8" />
            <rect x="288" y="123" width="102" height="44" rx="8" />
          </g>
          <path d="M31 27h14m-14 5h14m-14 5h14M33 84l-6 6 6 6M266 143l4 4 4-4M304 145h10m-5-5v10M354 30l4 4 4-4" stroke="#333" strokeWidth="2" fill="none" />
          <text x="64" y="24" fill="#636579">Orçamentos/Obras ›</text>
          <text x="64" y="49">Nova Obra</text>
          <path d="M278 35h12l-2-8q-4-5-8 0zM283 38h2" stroke="#333" strokeWidth="1.5" fill="none" />
          <rect x="282" y="10" width="26" height="15" rx="7" fill="#f54a00" />
          <text x="295" y="21" fill="white" textAnchor="middle" fontSize="11">99+</text>
          <circle cx="329" cy="32" r="14" fill="#eee" />
          <text x="329" y="36" fontSize="11" textAnchor="middle">CB</text>
          <text x="60" y="87" fontWeight="700">1 de 4 · Localização dos poços</text>
          <text x="60" y="105" fontSize="14" fill="#67697b">Rascunho salvo automaticamente</text>
          <path d="M327 84h10l3 3v10h-13zM330 84v5h6v-5M330 97v-5h7v5" stroke="currentColor" fill="none" strokeWidth="1.5" />
          <text x="348" y="95" fontSize="14">Salvar</text>
          <text x="12" y="150" fontSize="14">Poço</text>
          <text x="56" y="151" fontSize="18">Poço 1 · Marcado</text>
          <text x="323" y="150" fontSize="14">Adicionar</text>
          <svg y="174" width="402" height="562" viewBox={`${crop.x} 181 402 562`} overflow="hidden">
            <image href={src} width="693" height="903" />
          </svg>
          <rect x="13" y="681" width="176" height="42" rx="7" fill="white" />
          <text x="101" y="708" textAnchor="middle">Camadas e referências</text>
          <text x="12" y="757" fontSize="14" fill="#67697b">Ponto e endereço atualizados automaticamente.</text>
          {['Cliente / obra', 'Dados do poço', 'Análises'].map((label, i) => (
            <g key={label} transform={`translate(${12 + i * 129} 765)`}>
              <rect width="120" height="44" rx="8" stroke="#bbb" fill="white" />
              <text x="60" y="27" fontSize="15" textAnchor="middle">{label}</text>
            </g>
          ))}
          <path d="M0 818H402" stroke="#ddd" />
          <text x="12" y="841" fontSize="14" fontWeight="700">1 de 1 poços marcados</text>
          <text x="12" y="857" fontSize="13" fill="#67697b">Localizações completas</text>
          <rect x="291" y="822" width="99" height="44" rx="8" fill="#f54a00" />
          <text x="341" y="849" textAnchor="middle" fill="white">Avançar →</text>
        </>
      ) : (
        <>
          <path d="M20 17l2 7 7 2-7 2-2 7-2-7-7-2 7-2z" fill="#f54a00" />
          <text x="36" y="32" fontSize="18" fontWeight="700">Perfil técnico</text>
          <text x="12" y="55" fontSize="13" fill="#67697b">Poço 1 · Imagem gerada por IA</text>
          <text x="222" y="41">⤢  Ampliar</text>
          <path d="M330 30v10m-4-4 4 4 4-4m-11 2v5h14v-5" stroke="#222" fill="none" strokeWidth="1.6" />
          <rect y="74" width="360" height="101" fill="#fafafa" />
          <circle cx="20" cy="101" r="7" fill="white" stroke="#008d64" strokeWidth="1.5" />
          <path d="M17 101l2 2 4-4" stroke="#008d64" strokeWidth="1.5" fill="none" />
          <text x="36" y="107" fontWeight="700">Imagem pronta</text>
          <g fontSize="14" fill="#67697b">
            <text x="12" y="134">Imagem salva no rascunho. Amplie para conferir</text>
            <text x="12" y="154">os detalhes e as medidas.</text>
          </g>
          <svg y="175" width="360" height="548" viewBox={`${crop.x} 273 360 548`} overflow="hidden">
            <image href={src} width="693" height="903" />
          </svg>
          <path d="M0 723H360" stroke="#ddd" />
          <rect x="7" y="735" width="42" height="36" rx="8" stroke="#ddd" fill="white" />
          <rect x="57" y="735" width="42" height="36" rx="8" stroke="#ddd" fill="white" />
          <path d="M21 753h14m-9-5-5 5 5 5M72 747h9l3 3v9H72zM75 747v4h5v-4M75 759v-5h6v5" stroke="#222" strokeWidth="1.5" fill="none" />
          <rect x="107" y="735" width="246" height="36" rx="8" fill="#f54a00" />
          <text x="230" y="758" textAnchor="middle" fill="white">Salvar e avançar →</text>
        </>
      )}
    </svg>
  );
}
