let increase = document.getElementById("increase")
let decrease = document.getElementById("decrease")
let reset = document.getElementById("reset")
let label = document.getElementById("label")
let score =  0  ;


increase.onclick = function () {
    score++;
    label.textContent = score;
}




decrease.onclick = function () {
    score--;
    label.textContent = score;
}


reset.onclick = function () {
    score = 0;
    label.textContent = score;
}








