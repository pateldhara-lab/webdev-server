import { v4 as uuidv4 } from "uuid";
import model from "./model";

const escapeRegex = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export default function UsersDao() {
  const createUser = (user: any) => {
    const newUser = { ...user, _id: uuidv4() };
    return model.create(newUser);
  };
  const findAllUsers = () => model.find();
  const findUserById = (userId: string) => model.findById(userId);
  const findUserByUsername = (username: string) =>
    model.findOne({ username });
  const findUserByCredentials = (username: string, password: string) =>
    model.findOne({ username, password });
  const updateUser = (userId: string, user: any) => {
    const { _id, ...changes } = user ?? {};
    // A blank password means "leave the password alone".
    if (!changes.password) delete changes.password;
    return model.updateOne({ _id: userId }, { $set: changes });
  };
  const deleteUser = (userId: string) => model.deleteOne({ _id: userId });
  const findUsersByRole = (role: string) => model.find({ role });
  const findUsersByPartialName = (partialName: string) => {
    const regex = new RegExp(escapeRegex(partialName), "i");
    return model.find({ $or: [{ firstName: { $regex: regex } }, { lastName: { $regex: regex } }] });
  };
  return {
    createUser,
    findAllUsers,
    findUserById,
    findUserByUsername,
    findUserByCredentials,
    updateUser,
    deleteUser,
    findUsersByRole,
    findUsersByPartialName,
  };
}
