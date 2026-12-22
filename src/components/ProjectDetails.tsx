'use client';

import { useRef } from 'react';
import { projects, type ProjectId } from '@/content/projects';

export default function ProjectDetails({ id, featured = false }: { id: ProjectId; featured?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const project = projects[id];
  return (
    <>
      <button type="button" aria-haspopup="dialog" aria-controls={'case-' + id}
        onClick={() => dialog.current?.showModal()}
        className={featured ? 'btn w-full bg-ink text-white sm:w-auto' : 'self-start py-2 text-sm font-semibold underline decoration-current/40 underline-offset-4 hover:decoration-current'}>
        {featured ? 'Case DeoVita →' : <>Ver detalhes<span className="sr-only"> de {project.name}</span> ↗</>}
      </button>
      <dialog id={'case-' + id} ref={dialog} aria-labelledby={'title-' + id}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        className="m-auto max-h-[88dvh] w-[min(92vw,580px)] overflow-y-auto rounded-card bg-white text-left text-ink backdrop:bg-black/60 backdrop:backdrop-blur-sm">
        <div className="p-6 sm:p-10">
          <div className="mb-6 flex items-center justify-between gap-4">
            <h2 id={'title-' + id} className="font-wide text-2xl font-bold leading-tight tracking-tight sm:text-3xl">{project.name}</h2>
            <button type="button" aria-label="Fechar" onClick={() => dialog.current?.close()}
              className="h-11 w-11 shrink-0 rounded-full bg-mist text-2xl hover:bg-line">×</button>
          </div>
          {[['Desafio', project.challenge], ['Solução', project.solution], ['Resultado', project.result]].map(([label, text]) => (
            <div key={label} className="mb-5">
              <h3 className="font-wide mb-1 text-base font-bold text-brand">{label}</h3>
              <p className="text-[15px] leading-relaxed text-body">{text}</p>
            </div>
          ))}
          <a href="#contato" className="btn bg-brand text-white" onClick={() => dialog.current?.close()}>
            Falar sobre meu projeto →
          </a>
        </div>
      </dialog>
    </>
  );
}
