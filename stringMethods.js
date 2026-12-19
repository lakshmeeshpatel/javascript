let string = "Hello world";
console.log(string.charAt(0));

console.log(string[2]);

console.log(string.indexOf("l"));


console.log(string.length)

console.log(string.lastIndexOf("l"));



console.log(string.toUpperCase());




console.log(string.toLowerCase());

console.log(string.includes("H"));




console.log(string.startsWith("H"));


console.log(string.endsWith("o"));

console.log(string.replace("l", "0"));



console.log(string.replaceAll("l", "o"));






console.log(string.slice(0, 1));


console.log(string.slice(1, (string.length - 2)))







let userMail = "rohitsharma@gmail.com";


let userName = userMail.slice(0, userMail.indexOf("@"));


console.log(userName);



// capitalize the initial letter and smallcase for rest


let name2 = "   JohnathanBaGh   ";
let newName = name2.trim().charAt(0).toUpperCase() + name2.trim().slice(1).toLowerCase();

console.log(newName);



