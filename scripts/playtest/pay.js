import './boot.js';
const id = new URLSearchParams(self.PAGE.search).get('id');
document.getElementById('pay').addEventListener('click', () => parent.postMessage({ kind: 'paid', id }, '*'));
