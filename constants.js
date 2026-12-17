// constants are the values of the variables that cannot be changed during the execution of the program. In JavaScript, we can declare a constant using the const keyword. Once a constant is declared, its value cannot be changed or reassigned.

const pi = 3.14;
console.log(pi);



// You cant change the value of a constant variable. If you try to do so, you will get an error.





// circumference of a circle = 2 * pi * r



let r = 5;

let c = 2 * pi * r
console.log(c);



// calculate the area of a circle = pi * r * r





let submit = document.getElementById("submit2")
let radius = document.getElementById("radiusInput")
let result =  document.getElementById("result")


submit.onclick = function () {
    let radiusValue = Number(radius.value);
    let area = pi * (radiusValue * radiusValue)
    result.textContent = `the circumference of the given circle is ${area}`
}




