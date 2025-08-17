"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DataStore = void 0;
class DataStore {
    constructor() {
        this.data = [];
    }
    add(item) {
        this.data.push(item);
    }
    getAll() {
        return this.data;
    }
    remove(index) {
        if (index >= 0 && index < this.data.length) {
            this.data.splice(index, 1);
        }
        else {
            throw new Error("Index out of bounds");
        }
    }
}
exports.DataStore = DataStore;
const numberStore = new DataStore();
numberStore.add(1);
numberStore.add(2);
numberStore.add(3);
console.log(numberStore.getAll());
numberStore.remove(1);
