import { v4 as uuidv4 } from "uuid";

export default function AssignmentsDao(db: any) {
  const findAssignmentsForCourse = (courseId: string) =>
    db.assignments.filter((a: any) => a.course === courseId);
  const createAssignment = (assignment: any) => {
    const created = { ...assignment, _id: uuidv4() };
    db.assignments = [...db.assignments, created];
    return created;
  };
  const updateAssignment = (assignmentId: string, updates: any) => {
    const assignment = db.assignments.find((a: any) => a._id === assignmentId);
    if (assignment) Object.assign(assignment, updates);
    return assignment;
  };
  const deleteAssignment = (assignmentId: string) => {
    db.assignments = db.assignments.filter((a: any) => a._id !== assignmentId);
  };
  return {
    findAssignmentsForCourse,
    createAssignment,
    updateAssignment,
    deleteAssignment,
  };
}
