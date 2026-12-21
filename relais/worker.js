// Épopée : petit relais entre l'app et l'API Claude.
// Il garde la clé API cachée (secret ANTHROPIC_API_KEY du Worker)
// et n'accepte que les requêtes venant de l'app.
// À coller tel quel dans l'éditeur d'un Cloudflare Worker.

const ORIGINES = ['https://melanieguillaume.github.io'];
const MODELE = 'claude-opus-5-6';

const CONSIGNES = `Tu es le guide d'Épopée, une app où une personne curieuse apprend chaque soir une histoire vraie (histoire, économie, géopolitique, science…).
Elle te pose une question parce qu'un passage de l'épisode n'est pas clair pour elle.

Comment répondre :
- En français, en tutoyant, sur un ton chaleureux et simple, comme une amie qui s'y connaît.
- Court : 3 à 6 phrases, sauf si la question demande vraiment plus.
- Concret : dis qui fait quoi, à qui, et pourquoi. Explique chaque mot technique (indemniser, crédit, nationaliser…) avec un exemple de la vie courante.
- Elle est française : quand ça aide, compare avec la France.
- Pas de dates à retenir, pas de jargon, pas de titres ni de listes à puces, pas de gras.
- Reste factuelle. Si une chose est discutée par les historiens, dis-le en une phrase. Si tu ne sais pas, dis-le.
- Réponds seulement à la question, en t'appuyant sur le passage fourni.`;

function cors(origin) {
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin'
  };
}
function json(data, status, origin) {
  return new Response(JSON.stringify(data), { status, headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8' }, cors(origin)) });
}
function texte(x, max) { return typeof x === 'string' ? x.slice(0, max) : ''; }

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    if (!ORIGINES.includes(origin)) return new Response('Interdit', { status: 403 });
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(origin) });
    if (request.method !== 'POST') return json({ erreur: 'Méthode non acceptée' }, 405, origin);

    let body;
    try { body = await request.json(); } catch (e) { return json({ erreur: 'Requête illisible' }, 400, origin); }

    const episode = texte(body.episode, 200);
    const passage = texte(body.passage, 4000);
    // échanges précédents dans la même fenêtre : [{role:'user'|'assistant', texte}]
    const echanges = Array.isArray(body.echanges) ? body.echanges.slice(-8) : [];
    const question = texte(body.question, 600).trim();
    if (!question) return json({ erreur: 'Question vide' }, 400, origin);

    const messages = [];
    echanges.forEach(function (m) {
      if ((m.role === 'user' || m.role === 'assistant') && typeof m.texte === 'string' && m.texte.trim()) {
        messages.push({ role: m.role, content: m.texte.slice(0, 2000) });
      }
    });
    // la conversation doit commencer par l'utilisatrice et alterner
    while (messages.length && messages[0].role !== 'user') messages.shift();
    if (messages.length && messages[messages.length - 1].role === 'user') messages.pop();
    messages.push({ role: 'user', content: question });

    const systeme = CONSIGNES + '\n\nÉpisode : ' + episode + '\n\nLe passage qu\'elle est en train de lire :\n"""\n' + passage + '\n"""';

    let r;
    try {
      r = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': env.ANTHROPIC_API_KEY,
          'anthropic-version': '2026-10-21',
          'anthropic-beta': 'server-side-fallback-2026-07-01'
        },
        body: JSON.stringify({
          model: MODELE,
          max_tokens: 2000,
          output_config: { effort: 'low' },
          fallbacks: 'default',
          system: systeme,
          messages: messages
        })
      });
    } catch (e) {
      return json({ erreur: 'Impossible de joindre Claude' }, 502, origin);
    }
    const data = await r.json().catch(function () { return {}; });
    if (!r.ok) {
      const type = data && data.error && data.error.type;
      return json({ erreur: type === 'rate_limit_error' ? 'Trop de questions d\'un coup, réessaie dans une minute.' : 'Claude n\'a pas pu répondre (' + r.status + ').' }, 502, origin);
    }
    if (data.stop_reason === 'refusal') return json({ erreur: 'Claude a préféré ne pas répondre à cette question.' }, 200, origin);
    const reponse = (data.content || []).filter(function (b) { return b.type === 'text'; }).map(function (b) { return b.text; }).join('\n').trim();
    if (!reponse) return json({ erreur: 'Réponse vide, réessaie.' }, 502, origin);
    return json({ texte: reponse }, 200, origin);
  }
};
