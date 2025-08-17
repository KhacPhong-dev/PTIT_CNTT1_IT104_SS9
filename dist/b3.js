"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mergeObjects = mergeObjects;
function mergeObjects(obj1, obj2) {
    return Object.assign(Object.assign({}, obj1), obj2);
}
const person = { name: "Alice" };
const job = { role: "Developer" };
console.log(mergeObjects(person, job));
