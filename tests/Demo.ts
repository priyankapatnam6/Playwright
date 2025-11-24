let a=10;
console.log("a",a);

let score = 5;
score = score + 3;
console.log("Updated score:", score);

let numbers = [1, 2, 3];
console.log("Numbers:", numbers);

let user = { name: "John", age: 25 };
console.log("User details:", user);


function checkAge(age :number ) {
    let isAdult = age > 18;
    console.log("Is the person an adult?", isAdult); 
    let isTeenager = age >= 13 && age <= 19;
    console.log("Is the person a teenager?", isTeenager); }
checkAge(24);



