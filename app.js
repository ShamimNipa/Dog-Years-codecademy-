//my age has been included
const myAge = 30;
//early years included
var earlyYears = 2;

earlyYears = earlyYears * 10.5;

var laterYears = myAge - 2;
//recent age
laterYears *= 4;
console.log(earlyYears);
console.log(laterYears);
var myAgeInDogYears = (earlyYears + laterYears) ;

var myName = "Nipa".toLowerCase();
//put my name;
console.log(`My name is ${myName}. I am ${myAge} years old in human years, which is ${ myAgeInDogYears } years old in dog years.`
)
