let dice = document.getElementById("dice");
let result1 = document.getElementById("diceResult1");
let result2 = document.getElementById("diceResult2");
let result3 = document.getElementById("diceResult3");


dice.onclick = function () {
    let diceNumber1 = (Math.floor(Math.random() * 6) + 1)
    let diceNumber2 = (Math.floor(Math.random() * 6) + 1)
    let diceNumber3 = (Math.floor(Math.random() * 6) + 1)
    result1.textContent = diceNumber1;
    result2.textContent = diceNumber2;
    result3.textContent = diceNumber3;
}