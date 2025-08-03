// --- 1. GAME SETUP AND VARIABLES ---

// Get DOM elements for the game's user interface
const dialog = document.querySelector('dialog');
const restart = document.getElementById('restart');
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

// Game State Variables
let gameLoop; // Holds the ID of the game loop so it can be stopped
const snakeSize = 15; // The size of each snake segment and the grid unit
let score = 0; // The player's score

// Snake's direction of movement
let dx = 0;
let dy = 0;

// The snake's position and body segments (an array of objects)
let snake = [
    {x: 30, y: 30},
    {x: 15, y: 30},
    {x: 0, y: 30},
];

// The fruit's position
let fruitX = 120;
let fruitY = 120;

// --- 2. GAME FUNCTIONS (DRAWING & UTILITIES) ---

// Draws each segment of the snake on the canvas
function drawRect() {
    for (let i = 0; i < snake.length; i++) {
        ctx.beginPath();
        ctx.rect(snake[i].x, snake[i].y, snakeSize, snakeSize);
        ctx.fillStyle = 'black';
        ctx.fill();
        ctx.closePath();
    }
}

// Draws the fruit on the canvas
function drawFruit() {
    ctx.beginPath();
    ctx.rect(fruitX, fruitY, snakeSize, snakeSize);
    ctx.fillStyle = 'gold';
    ctx.fill();
    ctx.closePath();
}

// Draws the score on the canvas
function drawScore() {
    ctx.font = '25px Arial';
    ctx.fillStyle = 'white';
    ctx.fillText(`Score: ${score}`, 190, 480);
}

// Generates a new random position for the fruit that aligns with the grid
function generateNewFruitPosition() {
    fruitX = Math.floor(Math.random() * (canvas.width / snakeSize)) * snakeSize;
    fruitY = Math.floor(Math.random() * (canvas.height / snakeSize)) * snakeSize;
}

// Resets the game to its initial state
function resetGame() {
    snake = [
        {x: 30, y: 30},
        {x: 15, y: 30},
        {x: 0, y: 30},
    ];
    dx = snakeSize;
    dy = 0;
    score = 0;
    generateNewFruitPosition();
    // Start the game loop again
    gameLoop = setInterval(draw, 100);
}

// --- 3. THE MAIN GAME LOOP ---

function draw() {
    // 1. Get the current head's position
    const head = {x: snake[0].x, y: snake[0].y};
    
    // 2. Calculate the NEW head's position based on the current direction
    const newHead = {x: head.x + dx, y: head.y + dy};

    // 3. Check for Game Over conditions (wall and self-collision)
    if (newHead.y + snakeSize > canvas.height || newHead.y < 0 || newHead.x + snakeSize > canvas.width || newHead.x < 0) {
        clearInterval(gameLoop); // Stop the game loop
        dialog.showModal();
        return; // Exit the function to prevent further updates
    }
    
    // 4. Handle snake growth if a fruit is eaten
    if (newHead.x === fruitX && newHead.y === fruitY) {
        score++;
        generateNewFruitPosition();
    } else {
        // 5. If no fruit, remove the tail to maintain length
        snake.pop();
    }
    
    // 6. Add the new head to the beginning of the snake array
    snake.unshift(newHead);

    // 7. Clear the canvas and redraw all game elements
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawRect();
    drawFruit();
    drawScore();
}

// --- 4. EVENT LISTENERS AND GAME START ---

// Event listener for the restart button
restart.addEventListener('click', () => {
    dialog.close();
    resetGame();
});

// Event listener for keyboard input
document.addEventListener('keydown', (event) => {
    // Prevents the snake from reversing on itself
    if (event.key === 'w' && dy === 0) {
        dx = 0;
        dy = -snakeSize;
    } else if (event.key === 'a' && dx === 0) {
        dx = -snakeSize;
        dy = 0;
    } else if (event.key === 'd' && dx === 0) {
        dx = snakeSize;
        dy = 0;
    } else if (event.key === 's' && dy === 0) {
        dx = 0;
        dy = snakeSize;
    }
});

// Start the game loop for the first time
gameLoop = setInterval(draw, 100);