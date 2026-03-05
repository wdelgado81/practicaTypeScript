"use strict";
/*const message = "hello world!"
console.log(message)

function greet(person:string){
console.log(person)
}

greet("doroty")*/
Object.defineProperty(exports, "__esModule", { value: true });
const minivan = {
    wheels: 4,
    speed: 60,
    marker: 'Toyota',
    price: 30000
};
const fighter = {
    wheels: 6,
    speed: 2000,
    marker: 'Boeing',
    price: 3000000
};
function decribeVehicle(vehicle, key) {
    const value = vehicle[key];
    console.log(`The ${key} for this vehicle is ${value}`);
}
decribeVehicle(minivan, 'marker');
//# sourceMappingURL=sumary.js.map