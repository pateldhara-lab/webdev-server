import ModulesDao from "./dao";

export default function ModuleRoutes(app: any, db: any) {
  const dao = ModulesDao(db);

  const findModulesForCourse = (req: any, res: any) => {
    res.json(dao.findModulesForCourse(req.params.courseId));
  };
  const createModuleForCourse = (req: any, res: any) => {
    const module = { ...req.body, course: req.params.courseId };
    res.json(dao.createModule(module));
  };
  const deleteModule = (req: any, res: any) => {
    dao.deleteModule(req.params.moduleId);
    res.sendStatus(200);
  };
  const updateModule = (req: any, res: any) => {
    res.json(dao.updateModule(req.params.moduleId, req.body));
  };

  app.get("/api/courses/:courseId/modules", findModulesForCourse);
  app.post("/api/courses/:courseId/modules", createModuleForCourse);
  app.delete("/api/modules/:moduleId", deleteModule);
  app.put("/api/modules/:moduleId", updateModule);
}
