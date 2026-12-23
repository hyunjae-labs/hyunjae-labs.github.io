// Copy buttons of code blocks. One listener on the document: the script loads once, pages come and go.
if (!window.copyCodeReady) {
  window.copyCodeReady = true;
  document.addEventListener('click', async (event) => {
    const button = event.target.closest('.code-block-copy');
    const code = button?.closest('.code-block-container')?.querySelector('code');
    if (!code) return;
    await navigator.clipboard.writeText(code.textContent);
    button.classList.add('copied');
    setTimeout(() => button.classList.remove('copied'), 2000);
  });
}
