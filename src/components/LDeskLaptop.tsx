import Image from 'next/image';

type Props = { screen: string; label: string };

export default function LDeskLaptop({ screen, label }: Props) {
  return (
    <a href={screen} target="_blank" rel="noopener noreferrer"
      aria-label={`Ampliar: ${label}`}
      className="relative my-auto block w-[109%] max-w-[504px] cursor-zoom-in rounded-lg">
      <svg viewBox="0 0 1540 990" className="block w-full" aria-hidden="true">
        <defs>
          <linearGradient id="ldesk-lid" x2="0" y2="1">
            <stop stopColor="#b7bbc1" />
            <stop offset=".06" stopColor="#575b61" />
            <stop offset=".93" stopColor="#282a30" />
            <stop offset="1" stopColor="#93979e" />
          </linearGradient>
          <linearGradient id="ldesk-metal">
            <stop stopColor="#54585f" />
            <stop offset=".012" stopColor="#fafbfc" />
            <stop offset=".035" stopColor="#a5aab2" />
            <stop offset=".14" stopColor="#dcdfe2" />
            <stop offset=".85" stopColor="#eceef1" />
            <stop offset=".965" stopColor="#91969c" />
            <stop offset=".99" stopColor="#f7f8fb" />
            <stop offset="1" stopColor="#50535b" />
          </linearGradient>
          <linearGradient id="ldesk-edge" x2="0" y2="1">
            <stop stopColor="#a8acb3" />
            <stop offset="1" stopColor="#43474d" />
          </linearGradient>
          <radialGradient id="ldesk-shadow">
            <stop stopOpacity=".32" />
            <stop offset="1" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="770" cy="942" rx="770" ry="46" fill="url(#ldesk-shadow)" />
        <rect x="98" y="14" width="1344" height="899" rx="42" fill="url(#ldesk-lid)" />
        <rect x="104" y="20" width="1332" height="887" rx="36" fill="#121316" />
        <circle cx="770" cy="41" r="10" fill="#030407" />
        <circle cx="770" cy="41" r="5" fill="#25334a" />
        <circle cx="772" cy="39" r="2" fill="#7894ab" />
        <path d="M18 902H1522V917H18Z" fill="url(#ldesk-metal)" />
        <path d="M18 917H1522Q1502 943 1442 943H98Q38 943 18 917Z" fill="url(#ldesk-edge)" />
        <path d="M638 902H902Q896 916 879 916H661Q644 916 638 902" fill="#95999f" />
      </svg>
      <Image src={screen} alt={label} width={1280} height={800} unoptimized
        className="absolute left-[8.44156%] top-[6.26263%] w-[83.11688%]" />
    </a>
  );
}
