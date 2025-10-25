console.log(Boolean(10 == 10));
console.log(Boolean(10 == "10"));
console.log(Boolean(10 === "10"));

console.log(Boolean(10 != "10"));
console.log(Boolean(10 !== "10"));

console.log(Boolean(10 > 9));
console.log(Boolean(10 < 10));

console.log(Boolean(9 >= 9));
console.log(Boolean(10 <= 10));


//mantiqiy
console.log(Boolean(10 <= 10 && 5 > 9)) ;//false
console.log(Boolean(10 <= 10  5 > 9)) ;//true

console.log(Boolean(!(10 <= 10 && 5 > 9))) //true
console.log(Boolean(!(10 <= 10 && 5 > 9))) ;//false


//Belgilash
let x = 5;
console.log(x); //5
x += 5;
console.log(x); //10

let y = 5;
console.log(y); //5
x -= 5;
console.log(y); //0

let z = 5;
console.log(z); //5
z *= 5;
console.log(z); //25

let x = 5;
console.log(x); //5
x += 5;
console.log(x); //10