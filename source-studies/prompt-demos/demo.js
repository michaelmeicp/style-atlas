const copy = document.querySelector('#copy');
const prompt = document.querySelector('#prompt');
const status = document.querySelector('#status');
copy.hidden = false;
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(prompt.textContent);
    status.textContent = '已複製完整提示詞。';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(prompt);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = '已選取提示詞，請使用裝置的複製指令。';
  }
});
