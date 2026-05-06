const input = document.getElementById('input');
const output = document.getElementById('output');
const copyBtn = document.getElementById('copy');
const wrapBtn = document.getElementById('wrap');

let lastParsed = null;

function setWrap(wrapped) {
  output.style.whiteSpace = wrapped ? 'pre-wrap' : 'pre';
  wrapBtn.classList.toggle('active', wrapped);
  wrapBtn.textContent = wrapped ? 'Unwrap' : 'Wrap';
}

setWrap(true);

wrapBtn.addEventListener('click', () => {
  setWrap(output.style.whiteSpace !== 'pre-wrap');
});

copyBtn.addEventListener('click', () => {
  if (lastParsed === null) return;
  navigator.clipboard.writeText(JSON.stringify(lastParsed, null, 2)).then(() => {
    copyBtn.textContent = 'Copied!';
    copyBtn.classList.add('copied');
    setTimeout(() => {
      copyBtn.textContent = 'Copy';
      copyBtn.classList.remove('copied');
    }, 2000);
  });
});

function escape(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function highlight(value, indent = 0) {
  const pad = '  '.repeat(indent);
  const padIn = '  '.repeat(indent + 1);

  if (value === null) {
    return `<span class="json-null">null</span>`;
  }

  if (typeof value === 'boolean') {
    return `<span class="json-bool">${value}</span>`;
  }

  if (typeof value === 'number') {
    return `<span class="json-number">${value}</span>`;
  }

  if (typeof value === 'string') {
    return `<span class="json-string">"${escape(value)}"</span>`;
  }

  if (Array.isArray(value)) {
    if (value.length === 0) return `<span class="json-punct">[]</span>`;
    const items = value.map(v => `${padIn}${highlight(v, indent + 1)}`).join(`<span class="json-punct">,</span>\n`);
    return `<span class="json-punct">[</span>\n${items}\n${pad}<span class="json-punct">]</span>`;
  }

  if (typeof value === 'object') {
    const keys = Object.keys(value);
    if (keys.length === 0) return `<span class="json-punct">{}</span>`;
    const entries = keys.map(k => {
      const key = `<span class="json-key">"${escape(k)}"</span>`;
      return `${padIn}${key}<span class="json-punct">: </span>${highlight(value[k], indent + 1)}`;
    }).join(`<span class="json-punct">,</span>\n`);
    return `<span class="json-punct">{</span>\n${entries}\n${pad}<span class="json-punct">}</span>`;
  }

  return escape(String(value));
}

function parse() {
  const raw = input.value.trim();

  if (!raw) {
    lastParsed = null;
    output.innerHTML = '<span class="placeholder">Formatted JSON here</span>';
    copyBtn.hidden = true;
    wrapBtn.hidden = true;
    return;
  }

  try {
    const data = JSON.parse(raw);
    lastParsed = data;
    output.innerHTML = highlight(data);
    copyBtn.hidden = false;
    wrapBtn.hidden = false;
  } catch (e) {
    lastParsed = null;
    output.innerHTML = `<span class="error">Erreur : ${escape(e.message)}</span>`;
    copyBtn.hidden = true;
    wrapBtn.hidden = true;
  }
}

input.addEventListener('input', parse);
