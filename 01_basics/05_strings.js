const name  = "Aayush"
const repoCount = 50;


// for concatenation
console.log(name + repoCount + " Value "); // This is the old way of concatenation rather we can use template literals
console.log(`Hello my name is ${name} and my repo count is ${repoCount} `);

const gameName = new String('aayushJha');
console.log(gameName[0]);
console.log(gameName.__proto__);
console.log(gameName.length);
console.log(gameName.toUpperCase());
console.log(gameName.charAt(2));
console.log(gameName.indexOf('y'));
const newString = gameName.substring(0,4)
// const newString = gameName.substring(-8 ,4)  It doesnot obey  the -ve value replace it with 0 as  gameName.substring(0 ,4)
console.log(newString);
/*const anotherString = gameName.slice(-7,4);
console.log(anotherString);  output is  yu because  The negative is converted to positive index with the help of String length like gameName.slice(-7, 4); {-7 is conveted as 9 +(-7) = 2 so -7 is replaced by 2 hence it is evaluated as gameName.slice(2,4) thats why the value at index 2 and 3 considered and hence output is yu*/

const newStringOne = "      Aayush      ";
console.log(newStringOne);
console.log(newStringOne.trim());

const url = "https://Aayush.com//Aayush%20jha";
console.log(url.replace('%20','_'));
console.log(url.includes('url'));

const newName = "Aayush-jha-developer";
console.log(newName.split('-'));
let index  = 4;
console.log(gameName.charCodeAt(index));
console.log(newName.isWellFormed());
