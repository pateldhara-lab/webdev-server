import { v4 as uuidv4 } from "uuid";

export default function CoursesDao(db: any) {
  function findAllCourses() {
    return db.courses;
  }
  function findCoursesForEnrolledUser(userId: string) {
    const { courses, enrollments } = db;
    return courses.filter((course: any) =>
      enrollments.some(
        (e: any) => e.user === userId && e.course === course._id
      )
    );
  }
  function createCourse(course: any) {
    const newCourse = { ...course, _id: uuidv4() };
    db.courses = [...db.courses, newCourse];
    return newCourse;
  }
  function deleteCourse(courseId: string) {
    db.courses = db.courses.filter((c: any) => c._id !== courseId);
    db.enrollments = db.enrollments.filter((e: any) => e.course !== courseId);
  }
  function updateCourse(courseId: string, courseUpdates: any) {
    const course = db.courses.find((c: any) => c._id === courseId);
    if (course) Object.assign(course, courseUpdates);
    return course;
  }
  return {
    findAllCourses,
    findCoursesForEnrolledUser,
    createCourse,
    deleteCourse,
    updateCourse,
  };
}
