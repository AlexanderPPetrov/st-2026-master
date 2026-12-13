import { PI, sum } from "./math.js";
import * as math from "./math.js";
import test from "./test.js"
import { getUsers } from "./api.js";

const users = await getUsers()

const usersWithL = users.filter(( { name } ) => {
    return name.includes('l')
})

console.log(usersWithL)


const zipCodes = users.map(( user) => user.address.zipcode)
console.log(zipCodes)


const newPerson = { firstName: "Ivan", lastName: "Ivanov"}

const { lastName } = newPerson
//const lastName = newPerson.lastName

console.log(lastName)


const tralala = [function a(){}, function b(){}]


const [anAmazingFunctionA, theNotSoAmazingB] = tralala
anAmazingFunctionA()
theNotSoAmazingB()




math.PI
math.sum(4,5)


console.log(PI)
const result = sum(3,4)
console.log(result)