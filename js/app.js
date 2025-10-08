/*-------------------------------- Constants --------------------------------*/

const winningCombos = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
]


/*---------------------------- Variables (state) ----------------------------*/
//let board; 
//let turn; 
//let winner; 
//let tie; 

/*------------------------ Cached Element References ------------------------*/

const squareEls = document.querySelectorAll('.sqr'); // nodelist of all squares 
console.log('square id', squareEls);
const messageEl = document.querySelector('#message');
console.log('message', messageEl);


/*-------------------------------- Functions --------------------------------*/


let board = ['', '', '', '', '', '', '', '', ''];
let turn = 'X';
let winner = false; 
let tie = false;

const updateMessage = () => {
    if (winner === false && tie === false) {
        messageEl.textContent = `It's ${turn}'s turn`;
    } else if (winner === false && tie === true) {
        messageEl.textContent = 'You tied'
    } else {
        messageEl.textContent = `Congratulations! ${turn} wins!`
    }
};

const updateBoard = () => {
    board.forEach((squareValue, index) => {
    console.log('which square', squareValue);
    squareEls[index].textContent = squareValue;
    console.log(squareEls[index]);
    });
    };

updateBoard();


const render = () => {
    updateBoard();
    updateMessage();
};

const init = (event) => {
    console.log('Init function is running');
    board = ['', '', '', '', '', '', '', '', ''];
    turn = 'X';
    winner = false; 
    tie = false;
    render();
}

init(); // call the function once - call it when the app loads 

/*----------------------------- Event Listeners -----------------------------*/

const placePiece = (index) => {
    board[index] = turn; // update board with X or O 
    console.log('updated board', board); // check that it is updated 
}

const handleClick = (event) => {
    console.log('You clicked me');
    const squareIndex = event.target.id;
    console.log('Square index:', squareIndex);
    placePiece(squareIndex);
    checkForWinner();
    checkForTie();
    switchPlayerTurn();
    render();
} // define the function that runs when a square is clicked 

// attach event listener to each square 

squareEls.forEach((square) => {
    square.addEventListener('click', handleClick);
});


const checkForWinner = () => {
  for (let i = 0; i < winningCombos.length; i++) {
    let [a, b, c] = winningCombos[i];
    if (board[a] !== '' && board[a] === board[b] && board[a] === board[c]) {
      winner = true;
    }
  }
};


const checkForTie = () => {
    if (winner === true) {
        return;
    }
    let isFull = true;
    for (let i = 0; i < board.length; i++) {
        if (board[i] === '') {
            isFull = false;
            break;
        }
    } 
    if (isFull) {
        tie = true;
    } else {
        tie = false;
    }
console.log('tie status', tie);
};

const switchPlayerTurn = () => {
    if (winner === true) {
        return;
    } 
    if (turn === 'X') {
        turn = 'O';
    } else {
        turn = 'X';
    }
console.log('next turn', turn)    
};


const resetBtnEl = document.querySelector('#reset');
resetBtnEl.addEventListener('click', init);