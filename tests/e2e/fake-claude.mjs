// A pretend Claude for local tests: checks the request has the right shape, then says yes to everything except furniture.
// Run: node tests/e2e/fake-claude.mjs   (needs AI_API_BASE=http://127.0.0.1:4791 and any ANTHROPIC_API_KEY in .dev.vars)
import { createServer } from 'node:http';

const PORT = 4791;
let last = null;

createServer(async (req, res) => {
  let body = '';
  for await (const c of req) body += c;
  const json = (status, data) => { res.writeHead(status, { 'content-type': 'application/json' }); res.end(JSON.stringify(data)); };
  if (req.url === '/last') return json(200, last);
  if (req.method !== 'POST' || req.url !== '/v1/messages' || !req.headers.authorization) return json(404, { type: 'error', error: { type: 'not_found_error', message: 'Not here' } });
  const ask = JSON.parse(body);
  last = ask;
  const about = JSON.parse(ask.messages[0].content);
  const verdict = /chair|table|sofa/i.test(about.player_typed) ? { verdict: 'no', answer: '' } : { verdict: 'new', answer: about.player_typed };
  return json(200, {
    id: 'msg_pretend', type: 'message', role: 'assistant', model: ask.model, stop_reason: 'end_turn', stop_sequence: null,
    content: [{ type: 'thinking', thinking: '', signature: 'x' }, { type: 'text', text: JSON.stringify(verdict) }],
    usage: { input_tokens: 1, output_tokens: 1 },
  });
}).listen(PORT, '127.0.0.1', () => console.log(`Pretend Claude on ${PORT}`));
