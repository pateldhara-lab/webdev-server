import AssignmentsDao from "./dao";

export default function AssignmentRoutes(app: any) {
  const dao = AssignmentsDao();

  const findAssignmentsForCourse = async (req: any, res: any) => {
    res.json(await dao.findAssignmentsForCourse(req.params.courseId));
  };
  const createAssignmentForCourse = async (req: any, res: any) => {
    const created = await dao.createAssignment({
      ...req.body,
      course: req.params.courseId,
    });
    res.json(created);
  };
  const updateAssignment = async (req: any, res: any) => {
    const { assignmentId } = req.params;
    await dao.updateAssignment(assignmentId, req.body);
    res.json(await dao.findAssignmentById(assignmentId));
  };
  const deleteAssignment = async (req: any, res: any) => {
    const status = await dao.deleteAssignment(req.params.assignmentId);
    res.send(status);
  };

  app.get("/api/courses/:courseId/assignments", findAssignmentsForCourse);
  app.post("/api/courses/:courseId/assignments", createAssignmentForCourse);
  app.put("/api/assignments/:assignmentId", updateAssignment);
  app.delete("/api/assignments/:assignmentId", deleteAssignment);
}
