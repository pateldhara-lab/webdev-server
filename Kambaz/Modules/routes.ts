import ModulesDao from "./dao";

export default function ModuleRoutes(app: any) {
  const dao = ModulesDao();

  const findModulesForCourse = async (req: any, res: any) => {
    const modules = await dao.findModulesForCourse(req.params.courseId);
    res.json(modules);
  };
  const createModuleForCourse = async (req: any, res: any) => {
    const created = await dao.createModule({
      ...req.body,
      course: req.params.courseId,
    });
    res.json(created);
  };
  const deleteModule = async (req: any, res: any) => {
    const status = await dao.deleteModule(req.params.moduleId);
    res.send(status);
  };
  const updateModule = async (req: any, res: any) => {
    const { moduleId } = req.params;
    await dao.updateModule(moduleId, req.body);
    res.json(await dao.findModuleById(moduleId));
  };

  app.get("/api/courses/:courseId/modules", findModulesForCourse);
  app.post("/api/courses/:courseId/modules", createModuleForCourse);
  app.delete("/api/modules/:moduleId", deleteModule);
  app.put("/api/modules/:moduleId", updateModule);
}
