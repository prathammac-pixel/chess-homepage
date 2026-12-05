const board = document.getElementById('chessboard');
const files = ['a','b','c','d','e','f','g','h'];
const start = [
  ['♜','♞','♝','♛','♚','♝','♞','♜'],
  ['♟','♟','♟','♟','♟','♟','♟','♟'],
  ['','','','','','','',''],['','','','','','','',''],
  ['','','','','','','',''],['','','','','','','',''],
  ['♙','♙','♙','♙','♙','♙','♙','♙'],
  ['♖','♘','♗','♕','♔','♗','♘','♖']
];
let selected = null;
start.forEach((row, r) => row.forEach((piece, c) => {
  const square = document.createElement('div');
  square.className = `square ${(r+c)%2===0?'light':'dark'}`;
  square.dataset.position = `${files[c]}${8-r}`;
  if (piece) {
    const span = document.createElement('span');
    span.className = `piece ${r<2?'black':'white'}`;
    span.textContent = piece;
    square.appendChild(span);
  }
  square.addEventListener('click', () => {
    if (selected) {
      selected.classList.remove('selected');
      if (selected !== square) {
        square.classList.add('last-move');
        setTimeout(() => square.classList.remove('last-move'), 650);
        showToast(`Board preview: ${selected.dataset.position} → ${square.dataset.position}`);
      }
      selected = null;
    } else {
      selected = square;
      square.classList.add('selected');
    }
  });
  board.appendChild(square);
}));

const toast = document.getElementById('toast');
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

document.getElementById('menuToggle').addEventListener('click', () => {
  const nav = document.getElementById('mainNav');
  const isOpen = nav.classList.toggle('open');
  document.getElementById('menuToggle').setAttribute('aria-expanded', isOpen);
});
document.querySelectorAll('#mainNav a').forEach(link => link.addEventListener('click', () => {
  document.getElementById('mainNav').classList.remove('open');
  document.getElementById('menuToggle').setAttribute('aria-expanded', 'false');
}));
document.getElementById('playNow').addEventListener('click', () => showToast('Let’s play! Online matchmaking is a demo in this project.'));
document.querySelectorAll('[data-modal]').forEach(button => button.addEventListener('click', () => {
  document.getElementById(button.dataset.modal).classList.add('open');
}));
document.querySelectorAll('.modal-close').forEach(button => button.addEventListener('click', () => button.closest('.modal-backdrop').classList.remove('open')));
document.querySelectorAll('.modal-backdrop').forEach(backdrop => backdrop.addEventListener('click', event => {
  if (event.target === backdrop) backdrop.classList.remove('open');
}));
document.querySelectorAll('[data-demo]').forEach(button => button.addEventListener('click', () => {
  const action = button.dataset.demo === 'login' ? 'Login' : 'Sign up';
  button.closest('.modal-backdrop').classList.remove('open');
  showToast(`${action} button clicked — connect a backend to enable real accounts.`);
}));
