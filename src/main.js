import { createGame } from './game.js';

const root = document.getElementById('main');
const game = createGame(root);

function goHome() {
  game.goHome();
}

// Brand click returns home
const brand = document.getElementById('brandHome');
brand?.addEventListener('click', goHome);
brand?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    goHome();
  }
});

game.startAtHome();
