export const PI = 3.14

let name = "Ivan"
name = "Petar"

console.log(name)


export function sum(a,b) {
    return a + b
}

const sumFunction = (a, b) => {
    return a + b
} 

const myArray = [1,2,3,4]

const myRandomArray = ["Ivan", 1, undefined, true, {a:1}]

const person = {
    name: "Ivan",
    address: "Preslav 21A",
    city: "Plovdiv",
    age: 41,
    creditCard: {
        number: "12312123123123",
        cvv: "123",
        cardHolder: "Ivan Ivanov"
    },
    friends: ["Peter", "Georgi"],
    walk: function () {
        console.log("Ivan is walking")
    }
}
person.name = "Stamat"

const keyToChange = "name"
person[keyToChange] = "Petkan"

person.walk()



const amazingArray = [1,2,3,4,5,6,7,8,9]

const filterBigNumbers = (numbersArray, biggerThan = 5) => {
    return numbersArray.filter( (el) => el > biggerThan)
}

console.log(filterBigNumbers(amazingArray))
//[6,7,8,9]
console.log(filterBigNumbers(amazingArray, 3))
//[4,5,6,7,8,9]

amazingArray.map((el) => {
    return el * 2
})

//[2,4,6,8,....]


amazingArray.reduce((acc, el) => {
    return acc + el
}, 0)





