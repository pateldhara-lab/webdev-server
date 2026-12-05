import { v4 as uuidv4 } from "uuid";
import model from "./model";

export default function ModulesDao() {
  const findModulesForCourse = (courseId: string) =>
    model.find({ course: courseId });
  const createModule = (module: any) => {
    const newModule = { ...module, _id: uuidv4() };
    return model.create(newModule);
  };
  const deleteModule = (moduleId: string) => model.deleteOne({ _id: moduleId });
  const deleteModulesForCourse = (courseId: string) =>
    model.deleteMany({ course: courseId });
  const updateModule = (moduleId: string, moduleUpdates: any) => {
    const { _id, ...changes } = moduleUpdates ?? {};
    return model.updateOne({ _id: moduleId }, { $set: changes });
  };
  const findModuleById = (moduleId: string) => model.findById(moduleId);
  return {
    findModulesForCourse,
    createModule,
    deleteModule,
    deleteModulesForCourse,
    updateModule,
    findModuleById,
  };
}
