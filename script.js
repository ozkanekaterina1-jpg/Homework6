/*
const numbers = [1, 2, 3, 4, 5];
console.log(numbers);

numbers.push(6)
console.log(numbers);

numbers.shift()
console.log(numbers);

const evenNumbers = numbers.filter(number => number % 2 === 0);
console.log(evenNumbers);



const multiplyNumbers = numbers.map(number => number * 5)
console.log(multiplyNumbers);


const sum = numbers.reduce(function(total, number) {
    return total + number;
}, 0);
const average = sum / numbers.length;
console.log(average);

numbers.sort((a, b) => a - b);
console.log(numbers);
 */
/*
const celebrities = [
    {
        name: "Леонардо Ди Каприо",
        age: 51,
        role: "актер"
    },
    {
        name: "Тейлор Свифт",
        age: 36,
        role: "певица"
    },
    {
        name: "Том Холланд",
        age: 30,
        role: "актер"
    },
    {
        name: "Уилл Смит",
        age: 57,
        role: "актер"
    },
    {
        name: "Киану Ривз",
        age: 61,
        role: "актер"
    },
    {
        name: "Эмма Уотсон",
        age: 36,
        role: "актриса"
    },
    {
        name: "Билли Айлиш",
        age: 24,
        role: "певица"
    },
    {
        name: "Джеки Чан",
        age: 72,
        role: "актер"
    },
    {
        name: "Селена Гомес",
        age: 34,
        role: "певица"
    },
    {
        name: "Джастин Бибер",
        age: 32,
        role: "певец"
    }
];

const names = celebrities.map(celebrity => celebrity.name);
console.log(names);

const celebrityInfo = celebrities.map(celebrity => {
    return `${celebrity.name} is a ${celebrity.role}`;
});
console.log(celebrityInfo);

const oldest = celebrities.reduce((oldestPerson, celebrity) => {
    return celebrity.age > oldestPerson.age
        ? celebrity
        : oldestPerson;
});
console.log(oldest);

const youngest = celebrities.reduce((youngestPerson, celebrity) => {
    return celebrity.age < youngestPerson.age
        ? celebrity
        : youngestPerson;
});
console.log(youngest);

const ageDifference = oldest.age - youngest.age;
console.log(ageDifference);

const hasMinor = celebrities.some(celebrity => celebrity.age < 18);
console.log(hasMinor);

const olderThan20 = celebrities.filter(celebrity => celebrity.age > 20);
console.log(olderThan20);
 */