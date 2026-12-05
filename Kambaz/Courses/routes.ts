import CoursesDao from "./dao";
import EnrollmentsDao from "../Enrollments/dao";
import ModulesDao from "../Modules/dao";
import AssignmentsDao from "../Assignments/dao";

export default function CourseRoutes(app: any) {
  const dao = CoursesDao();
  const enrollmentsDao = EnrollmentsDao();
  const modulesDao = ModulesDao();
  const assignmentsDao = AssignmentsDao();

  // "current" means the user stored in the session.
  const resolveUserId = (req: any, res: any): string | null => {
    let { userId, uid } = req.params;
    let id = userId ?? uid;
    if (id === "current") {
      const currentUser = req.session["currentUser"];
      if (!currentUser) {
        res.sendStatus(401);
        return null;
      }
      id = currentUser._id;
    }
    return id;
  };

  const findAllCourses = async (req: any, res: any) => {
    res.json(await dao.findAllCourses());
  };
  const findCourseById = async (req: any, res: any) => {
    const course = await dao.findCourseById(req.params.courseId);
    if (!course) {
      res.sendStatus(404);
      return;
    }
    res.json(course);
  };
  const findCoursesForEnrolledUser = async (req: any, res: any) => {
    const userId = resolveUserId(req, res);
    if (!userId) return;
    res.json(await enrollmentsDao.findCoursesForUser(userId));
  };
  const createCourse = async (req: any, res: any) => {
    const newCourse = await dao.createCourse(req.body);
    const currentUser = req.session["currentUser"];
    if (currentUser) {
      await enrollmentsDao.enrollUserInCourse(currentUser._id, newCourse._id);
    }
    res.json(newCourse);
  };
  const updateCourse = async (req: any, res: any) => {
    const { courseId } = req.params;
    await dao.updateCourse(courseId, req.body);
    res.json(await dao.findCourseById(courseId));
  };
  const deleteCourse = async (req: any, res: any) => {
    const { courseId } = req.params;
    await enrollmentsDao.unenrollAllUsersFromCourse(courseId);
    await modulesDao.deleteModulesForCourse(courseId);
    await assignmentsDao.deleteAssignmentsForCourse(courseId);
    const status = await dao.deleteCourse(courseId);
    res.send(status);
  };
  const findUsersForCourse = async (req: any, res: any) => {
    const users = await enrollmentsDao.findUsersForCourse(req.params.cid);
    res.json(users);
  };
  const enrollUserInCourse = async (req: any, res: any) => {
    const uid = resolveUserId(req, res);
    if (!uid) return;
    const status = await enrollmentsDao.enrollUserInCourse(uid, req.params.cid);
    res.send(status);
  };
  const unenrollUserFromCourse = async (req: any, res: any) => {
    const uid = resolveUserId(req, res);
    if (!uid) return;
    const status = await enrollmentsDao.unenrollUserFromCourse(uid, req.params.cid);
    res.send(status);
  };

  app.get("/api/courses", findAllCourses);
  app.get("/api/courses/:courseId", findCourseById);
  app.post("/api/courses", createCourse);
  app.put("/api/courses/:courseId", updateCourse);
  app.delete("/api/courses/:courseId", deleteCourse);
  app.get("/api/courses/:cid/users", findUsersForCourse);
  app.get("/api/users/:userId/courses", findCoursesForEnrolledUser);
  app.post("/api/users/current/courses", createCourse);
  app.post("/api/users/:uid/courses/:cid", enrollUserInCourse);
  app.delete("/api/users/:uid/courses/:cid", unenrollUserFromCourse);
}
