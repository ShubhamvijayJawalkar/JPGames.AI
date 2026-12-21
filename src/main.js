import { createGame } from './game.js';

const root = document.getElementById('main');
const game = createGame(root);

function goTitle() {
  game.startAtTitle();
}

const brand = document.getElementById('brandHome');
brand?.addEventListener('click', goTitle);
brand?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    goTitle();
  }
});

const soundBtn = document.getElementById('btnSound');
soundBtn?.addEventListener('click', () => game.toggleSound());

game.startAtTitle();
