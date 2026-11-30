import { v4 as uuidv4 } from "uuid";

export default function ModulesDao(db: any) {
  function findModulesForCourse(courseId: string) {
    return db.modules.filter((m: any) => m.course === courseId);
  }
  function createModule(module: any) {
    const newModule = { ...module, _id: uuidv4() };
    db.modules = [...db.modules, newModule];
    return newModule;
  }
  function deleteModule(moduleId: string) {
    db.modules = db.modules.filter((m: any) => m._id !== moduleId);
  }
  function updateModule(moduleId: string, moduleUpdates: any) {
    const module = db.modules.find((m: any) => m._id === moduleId);
    if (module) Object.assign(module, moduleUpdates);
    return module;
  }
  return { findModulesForCourse, createModule, deleteModule, updateModule };
}
