import Image from 'next/image';

type Props = {
  src: string;
  label: string;
  className: string;
};

export default function Media({ src, label, className }: Props) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image src={src} alt={label} fill sizes="(max-width: 768px) 90vw, 640px" className="object-contain" />
    </div>
  );
}
