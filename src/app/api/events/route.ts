import { projects } from '@/content/projects';

const sources = new Set([...Object.keys(projects), 'resgate', 'direto', 'rodape']);
const actions = new Set(['whatsapp_form', 'whatsapp_link', 'whatsapp_reopen']);

export async function POST(request: Request) {
  const params = new URL(request.url).searchParams;
  const action = params.get('action') ?? '';
  const source = params.get('source') ?? '';
  if (!actions.has(action) || !sources.has(source)) return new Response(null, { status: 400 });

  // Only log known labels. Never forward the form or WhatsApp URL.
  console.info(JSON.stringify({ action, source, time: new Date().toISOString() }));
  return new Response(null, { status: 204 });
}
