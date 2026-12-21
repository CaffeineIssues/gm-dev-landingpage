import Image from 'next/image';

type Props = {
  src: string;
  label: string;
  className?: string;
  /** Background of the placeholder box shown while there is no image. */
  tone?: string;
  textTone?: string;
  fit?: 'contain' | 'cover';
  priority?: boolean;
};

/** Shows the image when `src` is set, otherwise a labelled placeholder box of the same size. */
export default function Media({ src, label, className = '', tone = 'bg-mist', textTone = 'text-muted', fit = 'contain', priority }: Props) {
  if (src) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image src={src} alt={label} fill priority={priority} sizes="(max-width: 768px) 100vw, 700px" className={fit === 'contain' ? 'object-contain' : 'object-cover'} />
      </div>
    );
  }
  return (
    <div role="img" aria-label={label} className={`flex items-center justify-center p-4 text-center text-[13px] ${tone} ${textTone} ${className}`}>
      {label}
    </div>
  );
}
