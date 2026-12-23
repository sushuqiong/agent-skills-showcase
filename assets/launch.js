(() => {
  const root = document.querySelector('.launch');
  const languageButtons = [...document.querySelectorAll('[data-set-language]')];
  languageButtons.forEach(button => button.addEventListener('click', () => {
    const language = button.dataset.setLanguage;
    root.dataset.lang = language;
    languageButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  }));
  const fallbackCopy = text => {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const copied = document.execCommand('copy');
    area.remove();
    return copied;
  };
  document.querySelectorAll('[data-copy-target]').forEach(button => button.addEventListener('click', async () => {
    const target = document.getElementById(button.dataset.copyTarget);
    if (!target) return;
    const text = target.innerText.trim();
    let copied = false;
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch {
      copied = fallbackCopy(text);
    }
    const original = button.dataset.original || button.textContent;
    button.dataset.original = original;
    button.textContent = copied ? button.dataset.copied : button.dataset.failed;
    button.classList.toggle('copied', copied);
    setTimeout(() => { button.textContent = original; button.classList.remove('copied'); }, 1800);
  }));
})();
