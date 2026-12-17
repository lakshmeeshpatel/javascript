let name = window.prompt("Enter your name");
console.log("Hello " + name + " Welcome to the world of JavaScript");






let age = document.getElementById("ageInput");
let result = document.getElementById("result");
let submitButton = document.getElementById("submit");


submitButton.onclick = function() {
    let finalAge = age.value;
    result.innerHTML = "Your age is: " + finalAge;
}

