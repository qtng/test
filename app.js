let count = 0;
document.getElementById('ping').addEventListener('click', () => {
  count++;
  document.getElementById('out').textContent = 'Klicks: ' + count;
});