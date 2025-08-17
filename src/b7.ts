export interface User {
  id: number;
  name: string;
  email: string;
}
export function updateUser(user: User, updates: Partial<User>): User {

  if (updates.id !== undefined) {
    throw new Error("Id cannot be changed");
  }

  const updatedUser: User = { ...user, ...updates };

  return updatedUser;
}

const user: User = {
    id: 1,
    name: "Alice",
    email: "alice@example.com",
};
const updates = {
    name: "Alice Johnson",
};