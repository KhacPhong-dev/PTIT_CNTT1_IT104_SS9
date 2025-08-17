"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createObject = createObject;
function createObject(keys, values) {
    if (keys.length !== values.length) {
        throw new Error("Keys and values arrays must have the same length");
    }
    const result = {};
    for (let i = 0; i < keys.length; i++) {
        result[keys[i]] = values[i];
    }
    return result;
}
const keys = ['name', 'age', 'email'];
const values = ['Alice', 25, 'alice@example.com'];
createObject(keys, values);
