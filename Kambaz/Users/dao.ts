import { v4 as uuidv4 } from "uuid";

export default function UsersDao(db: any) {
  const findUserByCredentials = (username: string, password: string) =>
    db.users.find((u: any) => u.username === username && u.password === password);
  const findUserByUsername = (username: string) =>
    db.users.find((u: any) => u.username === username);
  const findUserById = (userId: string) =>
    db.users.find((u: any) => u._id === userId);
  const findAllUsers = () => db.users;
  const createUser = (user: any) => {
    const newUser = { ...user, _id: uuidv4() };
    db.users = [...db.users, newUser];
    return newUser;
  };
  const updateUser = (userId: string, user: any) => {
    db.users = db.users.map((u: any) => (u._id === userId ? { ...u, ...user } : u));
    return db.users.find((u: any) => u._id === userId);
  };
  return {
    findUserByCredentials,
    findUserByUsername,
    findUserById,
    findAllUsers,
    createUser,
    updateUser,
  };
}
