import { v4 as uuidv4 } from "uuid";
import model from "./model";

export default function AssignmentsDao() {
  const findAssignmentsForCourse = (courseId: string) =>
    model.find({ course: courseId });
  const findAssignmentById = (assignmentId: string) =>
    model.findById(assignmentId);
  const createAssignment = (assignment: any) => {
    const newAssignment = { ...assignment, _id: uuidv4() };
    return model.create(newAssignment);
  };
  const updateAssignment = (assignmentId: string, updates: any) => {
    const { _id, ...changes } = updates ?? {};
    return model.updateOne({ _id: assignmentId }, { $set: changes });
  };
  const deleteAssignment = (assignmentId: string) =>
    model.deleteOne({ _id: assignmentId });
  const deleteAssignmentsForCourse = (courseId: string) =>
    model.deleteMany({ course: courseId });
  return {
    findAssignmentsForCourse,
    findAssignmentById,
    createAssignment,
    updateAssignment,
    deleteAssignment,
    deleteAssignmentsForCourse,
  };
}
