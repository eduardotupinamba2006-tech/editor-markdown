const editor = document.getElementById('editor');
const preview = document.getElementById('preview');

function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function parseMarkdown(raw) {
  let text = escapeHtml(raw);

  // Blocos de código ```...```
  text = text.replace(/```([\s\S]*?)```/g, (_, code) => `<pre><code>${code.trim()}</code></pre>`);

  // Títulos
  text = text.replace(/^### (.*)$/gm, '<h3>$1</h3>');
  text = text.replace(/^## (.*)$/gm, '<h2>$1</h2>');
  text = text.replace(/^# (.*)$/gm, '<h1>$1</h1>');

  // Citação
  text = text.replace(/^> (.*)$/gm, '<blockquote>$1</blockquote>');

  // Negrito e itálico
  text = text.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  text = text.replace(/\*(.+?)\*/g, '<em>$1</em>');

  // Código inline
  text = text.replace(/`(.+?)`/g, '<code>$1</code>');

  // Links [texto](url)
  text = text.replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');

  // Listas (linhas consecutivas iniciadas com "- ")
  text = text.replace(/(^- .*(\n|$))+/gm, (block) => {
    const items = block.trim().split('\n').map(line => `<li>${line.replace(/^- /, '')}</li>`).join('');
    return `<ul>${items}</ul>`;
  });

  // Parágrafos: linhas restantes que não viraram tags de bloco
  text = text
    .split('\n')
    .map(line => {
      const trimmed = line.trim();
      if (trimmed === '' || /^<(h1|h2|h3|ul|li|blockquote|pre)/.test(trimmed)) return line;
      return `<p>${line}</p>`;
    })
    .join('\n');

  return text;
}

function render() {
  preview.innerHTML = parseMarkdown(editor.value);
}

editor.addEventListener('input', render);
render();
