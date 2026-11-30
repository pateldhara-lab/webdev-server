import AssignmentsDao from "./dao";

export default function AssignmentRoutes(app: any, db: any) {
  const dao = AssignmentsDao(db);

  const findAssignmentsForCourse = (req: any, res: any) => {
    res.json(dao.findAssignmentsForCourse(req.params.courseId));
  };
  const createAssignmentForCourse = (req: any, res: any) => {
    res.json(dao.createAssignment({ ...req.body, course: req.params.courseId }));
  };
  const updateAssignment = (req: any, res: any) => {
    res.json(dao.updateAssignment(req.params.assignmentId, req.body));
  };
  const deleteAssignment = (req: any, res: any) => {
    dao.deleteAssignment(req.params.assignmentId);
    res.sendStatus(200);
  };

  app.get("/api/courses/:courseId/assignments", findAssignmentsForCourse);
  app.post("/api/courses/:courseId/assignments", createAssignmentForCourse);
  app.put("/api/assignments/:assignmentId", updateAssignment);
  app.delete("/api/assignments/:assignmentId", deleteAssignment);
}
