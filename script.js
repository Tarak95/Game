const box = document.querySelector(".box")
const usernameInput = document.querySelector(".usernameInput")
const startBtn = document.querySelector(".startBtn")
const userErr = document.querySelector(".userErr")

const playerOneBox = document.querySelector(".playerOneBox")
const playerOneInput = document.querySelector(".playerOneInput")
const playerOneBtn = document.querySelector(".playerOneBtn")
const playerOneErr = document.querySelector(".playerOneErr")

const playerTwoBoxName = document.querySelector(".playerTwoBoxName")
const playerTwoNameHeading = document.querySelector(".playerTwoNameHeading")
const playerTwoNameInput = document.querySelector(".playerTwoNameInput")
const playerTwoNameBtn = document.querySelector(".playerTwoNameBtn")
const playerTwoNameErr = document.querySelector(".playerTwoNameErr")

const playerOneWin = document.querySelector(".playerOneWin")
const playerTwoWin = document.querySelector(".playerTwoWin")

const playerTwoBox = document.querySelector(".playerTwoBox")
const playerTwoInput = document.querySelector(".playerTwoInput")
const playerTwoBtn = document.querySelector(".playerTwoBtn")


const name = document.querySelector(".name")
const playerTwoName = document.querySelector(".playerTwoName")

const chance = document.querySelector(".chance")

let chanceNumber = 5

startBtn.addEventListener("click", function () {
    console.log(usernameInput.value);
    if (usernameInput.value == "") {
        userErr.innerHTML = "<h4>Please give your name</h4>";
        // usernameInput.placeholder = "Please give your name"
    } else {
        playerOneBox.style.display = "block"
        box.style.display = "none"
        name.innerHTML = usernameInput.value
        name.style.color = "green"
    }
})
playerOneBtn.addEventListener("click", function () {
    console.log(playerOneInput.value);
    if (playerOneInput.value == "") {
        playerOneErr.innerHTML = "<button>Please give a number</button>";
        // playerOneInput.placeholder = "Please give your name"
    }
    else {
        playerTwoBoxName.style.display = "block"
        playerOneBox.style.display = "none"
        name.innerHTML = playerOneInput.value
    }

})
playerTwoNameBtn.addEventListener("click", function () {
    console.log(playerTwoNameInput.value);
    if (playerTwoNameInput.value == "") {
        playerTwoNameErr.innerHTML = "<h4>Please give your name</h4>";

    }
    else {
        playerTwoBox.style.display = "block"
        playerTwoBoxName.style.display = "none"
        playerTwoName.innerHTML = playerTwoNameInput.value
        playerTwoName.style.color = "green"
    }

})

playerTwoBtn.addEventListener("click", function () {
    if (playerOneInput.value == playerTwoInput.value) {
        console.log("Player 2 is win");
        playerTwoWin.style.display = "block"
        playerTwoBox.style.display = "none"
    }
    else {
        chanceNumber--
        chance.innerHTML = chanceNumber
        if (chanceNumber == 0) {
            playerOneWin.style.display = "block"
            playerTwoBox.style.display = "none"
        } else {
            console.log("Player 1 is win");
        }
    }

})
