import EnrollmentsDao from "./dao";

export default function EnrollmentRoutes(app: any, db: any) {
  const dao = EnrollmentsDao(db);
  const resolveUser = (req: any, res: any) => {
    let { userId } = req.params;
    if (userId === "current") {
      const currentUser = req.session["currentUser"];
      if (!currentUser) {
        res.sendStatus(401);
        return null;
      }
      userId = currentUser._id;
    }
    return userId;
  };
  const enroll = (req: any, res: any) => {
    const userId = resolveUser(req, res);
    if (!userId) return;
    dao.enrollUserInCourse(userId, req.params.courseId);
    res.sendStatus(200);
  };
  const unenroll = (req: any, res: any) => {
    const userId = resolveUser(req, res);
    if (!userId) return;
    dao.unenrollUserFromCourse(userId, req.params.courseId);
    res.sendStatus(200);
  };
  app.post("/api/users/:userId/courses/:courseId", enroll);
  app.delete("/api/users/:userId/courses/:courseId", unenroll);
}
