let secret, tries, lo, hi, gameOver;

function resetGame() {
  secret = Math.floor(Math.random() * 100) + 1;
  tries = 0;
  lo = 1;
  hi = 100;
  gameOver = false;

  document.getElementById('tries-num').textContent = '0';
  document.getElementById('lo-num').textContent = '1';
  document.getElementById('hi-num').textContent = '100';

  const hint = document.getElementById('hint-area');
  hint.className = '';
  document.getElementById('hint-arrow').textContent = '🎯';
  document.getElementById('hint-text').textContent = 'Enter a number and hit GUESS';

  document.getElementById('guess-input').value = '';
  document.getElementById('guess-input').disabled = false;
  document.getElementById('guess-btn').disabled = false;
  document.getElementById('play-again').style.display = 'none';

  document.getElementById('guess-list').innerHTML = '';
  document.getElementById('history-section').style.display = 'none';

  document.getElementById('guess-input').focus();
}

function submitGuess() {
  if (gameOver) return;

  const input = document.getElementById('guess-input');
  const val = parseInt(input.value);

  if (isNaN(val) || val < 1 || val > 100) {
    document.getElementById('hint-area').className = '';
    document.getElementById('hint-arrow').textContent = '⚠️';
    document.getElementById('hint-text').textContent = 'Enter a number between 1 and 100';
    return;
  }

  tries++;
  input.value = '';
  document.getElementById('tries-num').textContent = tries;

  const hint = document.getElementById('hint-area');
  const arrow = document.getElementById('hint-arrow');
  const text = document.getElementById('hint-text');

  const pill = document.createElement('span');
  pill.className = 'guess-pill';
  pill.textContent = val;

  if (val === secret) {
    gameOver = true;
    hint.className = 'win win-flash';
    arrow.textContent = '🏆';
    text.textContent = `${secret} is correct! ${tries} ${tries === 1 ? 'try' : 'tries'} — ${getRating(tries)}`;
    pill.className = 'guess-pill correct';
    document.getElementById('guess-input').disabled = true;
    document.getElementById('guess-btn').disabled = true;
    document.getElementById('play-again').style.display = 'block';
  } else if (val < secret) {
    lo = Math.max(lo, val + 1);
    hint.className = 'higher';
    arrow.textContent = '↑';
    text.textContent = `Higher than ${val}`;
    pill.className = 'guess-pill low';
  } else {
    hi = Math.min(hi, val - 1);
    hint.className = 'lower';
    arrow.textContent = '↓';
    text.textContent = `Lower than ${val}`;
    pill.className = 'guess-pill high';
  }

  document.getElementById('lo-num').textContent = lo;
  document.getElementById('hi-num').textContent = hi;

  document.getElementById('guess-list').appendChild(pill);
  document.getElementById('history-section').style.display = 'block';

  if (!gameOver) input.focus();
}

function getRating(t) {
  if (t <= 3) return 'INSANE 🔥';
  if (t <= 5) return 'NICE 👏';
  if (t <= 7) return 'SOLID ✅';
  return 'KEEP PRACTICING 💀';
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('guess-input').addEventListener('keydown', e => {
    if (e.key === 'Enter') submitGuess();
  });
  resetGame();
});