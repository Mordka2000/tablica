// CHWILOWO: każda strona pokazuje zdjęcie z linku w /zdjecie.txt (pusty plik = zwykłe strony).
// Strona wczytuje ten plik zamiast swojego skryptu; data-dalej to jej właściwy skrypt.
(() => {
  const dalej = document.currentScript.dataset.dalej, html = document.documentElement;
  const zwykla = () => { html.style.visibility = ''; if (dalej) import(dalej); };
  html.style.visibility = 'hidden';
  fetch('/zdjecie.txt', { cache: 'no-store' }).then(r => r.ok ? r.text() : '').catch(() => '').then(t => {
    const src = t.trim().split('\n')[0].trim();
    if (!/^https:\/\//.test(src)) return zwykla();
    const img = Object.assign(document.createElement('img'), { src, alt: '' });
    img.style.cssText = 'display:block;width:100vw;height:100vh;object-fit:contain;background:#000';
    const stare = [...document.body.childNodes], staryStyl = document.body.style.cssText;
    img.onerror = () => { document.body.replaceChildren(...stare); document.body.style.cssText = staryStyl; zwykla(); };
    document.body.style.cssText = 'margin:0;background:#000;overflow:hidden'; document.body.replaceChildren(img); html.style.visibility = '';
  });
})();
