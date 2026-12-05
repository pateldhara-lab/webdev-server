import { v4 as uuidv4 } from "uuid";
import model from "./model";

export default function CoursesDao() {
  const findAllCourses = () => model.find();
  const findCourseById = (courseId: string) => model.findById(courseId);
  const createCourse = (course: any) => {
    const newCourse = { ...course, _id: uuidv4() };
    return model.create(newCourse);
  };
  const deleteCourse = (courseId: string) => model.deleteOne({ _id: courseId });
  const updateCourse = (courseId: string, courseUpdates: any) => {
    const { _id, ...changes } = courseUpdates ?? {};
    return model.updateOne({ _id: courseId }, { $set: changes });
  };
  return { findAllCourses, findCourseById, createCourse, deleteCourse, updateCourse };
}
