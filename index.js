let miles = 30
let round = 0
let gameOn = false

let mileEl = document.getElementById("mile-el")
let happenEl = document.getElementById("happen-el")
let start = document.getElementById("start-game-btn")
let gambleButton = document.getElementById("gamble-btn")
let nightButton = document.getElementById("night-btn")
let resetButton = document.getElementById("reset-btn")

start.addEventListener("click", function startGame(){
    if(!gameOn){
        miles = 30
        round = 1
        mileEl.textContent =  "" + miles
        gameOn = true   
    }
})

gambleButton.addEventListener("click", function gamble(){
    if(gameOn){
        let opt = Math.floor(Math.random() * 6)
        if(opt === 0){
            happenEl.textContent = "Whoa you got caught in a storm unlucky (-6sp)"
            miles -= 6
        } else if(opt === 1){
            happenEl.textContent = "Oh look at the rain, so nice (+2sp)"
            miles += 2
        } else if(opt === 2){
            happenEl.textContent = "I hate traffic (-3sp)"
            miles -= 3;
        } else if(opt === 3){
            happenEl.textContent = "The clouds they're so... peaceful (+3sp)"
            miles += 3
        } else {
            happenEl.textContent = "Watch the deer! (-2sp)"
            miles -= 2
        }
        mileEl.textContent = "" + miles
    }
    if(miles <= 0){
        happenEl.textContent = "Unlucky, you ran out of gas. You lose"
        gameOn = false
        mileEl.textContent = "" + 0
    }
    round++
})

nightButton.addEventListener("click", function night(){
    happenEl.textContent = "Good job you made it through " + round + " miles, you win!"
    gameOn = false
})

resetButton.addEventListener("click", function reset(){
    miles = 30
    round = 0
    mileEl.textContent = "" + miles
    happenEl.textContent = "Game reset, click start to play again"
    gameOn = false
})