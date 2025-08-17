"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateUser = updateUser;
function updateUser(user, updates) {
    if (updates.id !== undefined) {
        throw new Error("Id cannot be changed");
    }
    const updatedUser = Object.assign(Object.assign({}, user), updates);
    return updatedUser;
}
const user = {
    id: 1,
    name: "Alice",
    email: "alice@example.com",
};
const updates = {
    name: "Alice Johnson",
};
