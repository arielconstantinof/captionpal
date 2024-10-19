import './style.css';

const BASE = import.meta.env.VITE_OPENAI_BASE_URL || 'https://api.openai.com/v1';
const KEY = import.meta.env.VITE_OPENAI_API_KEY;
const MODEL = import.meta.env.VITE_MODEL || 'gpt-4o-mini';

async function caption(text) {
  const res = await fetch(`${BASE}/chat/completions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${KEY}` },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 80,
      messages: [
        { role: 'system', content: 'Write one short Instagram caption.' },
        { role: 'user', content: text },
      ],
    }),
  });
  const data = await res.json();
  return data.choices?.[0]?.message?.content ?? '(no caption)';
}

const root = document.getElementById('root');
root.innerHTML = `
  <main class="cp">
    <h1>CaptionPal</h1>
    <p class="sub">Prototype · captions for your posts</p>
    <textarea id="t" placeholder="Describe your photo…"></textarea>
    <button id="b">Write caption</button>
    <p id="o" class="out"></p>
    <footer>v0.3.1 · internal prototype</footer>
  </main>`;

document.getElementById('b').onclick = async () => {
  const o = document.getElementById('o');
  o.textContent = '…';
  try {
    o.textContent = await caption(document.getElementById('t').value || 'a sunset');
  } catch {
    o.textContent = 'Something went wrong.';
  }
};
