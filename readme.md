# User Story 

As a user I want to see a landing page when I arrive, so that I know I am in the right place 
As a user I want to see a grid where I will be putting my Xs and Os 
As a user I want to see the computer put its choices too so that I know how to react to them and try to win 
As a user I want to be presented with a clear message indicating who the winner is so I can understand the outcome 
As a user I want to see a celebration message telling me I won so that I can enhance my user experience 
As a user I want to see a clear option to play another round so that I can improve my score 

# Pseudocode 

Display an empty tic-tac-toe board when the page is initially displayed.
A player can click on the nine cells to make a move.
Every click will alternate between marking an X and O.
Display whose turn it is (X or O).
The cell cannot be played again once occupied with an X or O.
Provide win logic and display a winning message.
Provide logic for a cat’s game (tie), also displaying a message.
Provide a Reset Game button that will clear the contents of the board.

//1 Define the required variables used to track the state of the game.

//2 Store cached element references.

//3 Upon loading, the game state should be initialized, and a function should 
//   be called to render this game state.

//4 The state of the game should be rendered to the user.

//5 Define the required constants.

//6 Handle a player clicking a square with a `handleClick` function.

//7 Create Reset functionality.
