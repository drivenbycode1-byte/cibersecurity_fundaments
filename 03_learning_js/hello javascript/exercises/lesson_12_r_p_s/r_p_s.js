      let score = JSON.parse(localStorage.getItem('score')) || {
        wins: 0,
        losses: 0,
        ties: 0
      };

      update_score_element();

      let isAutoPlaying = false;
      let intervalId;

      function auto_play() {
        const autoPlayButton =
          document.querySelector('.auto-play-button');

        if (!isAutoPlaying) {
          intervalId = setInterval(() => {
            const playerMove = pickComputerMove();
            playGame(playerMove);
          }, 1000);
          isAutoPlaying = true;
          autoPlayButton.innerHTML = 'Stop Playing';
        } else {
          clearInterval(intervalId);
          isAutoPlaying = false;
          autoPlayButton.innerHTML = 'Auto Play';
        }
      }

      document.querySelector('.js-rock-button').addEventListener('click', () => {
        playGame('rock');
      });

      document.querySelector('.js-paper-button').addEventListener('click', () => {
        playGame('paper');
      });

      document.querySelector('.js-scissors-button').addEventListener('click', () => {
        playGame('scissors');
      });

      document.querySelector('.auto-play-button').addEventListener('click', () => {auto_play();});

      document.querySelector('.reset_score_button').addEventListener('click', () => {
          showResetConfirmation();
        });

      document.body.addEventListener('keydown', (event) => {
        if (event.key === 'r') {
          playGame('rock');
        } else if (event.key === 'p') {
          playGame('paper');
        } else if (event.key === 's') {
          playGame('scissors')
        } else if (event.key === 'a') {
          auto_play();
        } else if (event.key === 'Backspace') {
          showResetConfirmation();
        }
      });
      
      function playGame(playerMove) { 
        let computerMove = pickComputerMove();

        let result = '';

        if (playerMove === 'scissors') {
          if (computerMove === 'rock') {
            result = 'You lose.';
          } else if (computerMove === 'paper') {
            result = 'You win.';
          } else if (computerMove === 'scissors') {
            result = 'Tie.';
          }

        } else if (playerMove === 'paper') {
          if (computerMove === 'rock') {
            result = 'You win.';
          } else if (computerMove === 'paper') {
            result = 'Tie.';
          } else if (computerMove === 'scissors') {
            result = 'You lose.';
          }
          
        } else if (playerMove === 'rock') {
          if (computerMove === 'rock') {
            result = 'Tie.';
          } else if (computerMove === 'paper') {
            result = 'You lose.';
          } else if (computerMove === 'scissors') {
            result = 'You win.';
          }
        }

        if (result === 'You win.') {
          score.wins += 1;
        } else if (result === 'You lose.') {
          score.losses += 1;
        } else if (result === 'Tie.') {
          score.ties += 1;
        }

        localStorage.setItem('score', JSON.stringify(score));

        update_score_element();

        document.querySelector('.js_result').innerHTML = result;

        document.querySelector('.js_moves').innerHTML = `You 
        <img src="../../images_css/${playerMove}-emoji.png" class="move_icon">
        <img src="../../images_css/${computerMove}-emoji.png" class="move_icon">
        Computer`;

      }

      function update_score_element () {
        document.querySelector('.js_score').innerHTML = `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`
      }

      function pickComputerMove() {
        const randomNumber = Math.random();

        let computerMove = '';

        if (randomNumber >= 0 && randomNumber < 1 / 3) {
          computerMove = 'rock';
        } else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3) {
          computerMove = 'paper';
        } else if (randomNumber >= 2 / 3 && randomNumber < 1) {
          computerMove = 'scissors';
        }

        return computerMove;
      }

      function showResetConfirmation() {
        document.querySelector('.js-confirmation-message').innerHTML = `
          Are you sure you want to reset the score?

          <button class="js-yes-button">Yes</button>
          <button class="js-no-button">No</button>
        `;

        document.querySelector('.js-yes-button').addEventListener('click', () => {
            score.wins = 0;
            score.losses = 0;
            score.ties = 0;

            localStorage.removeItem('score');
            update_score_element();
            document.querySelector('.js-confirmation-message').innerHTML = '';
          });

        document.querySelector('.js-no-button').addEventListener('click', () => {
            document.querySelector('.js-confirmation-message').innerHTML = '';
          });
      }