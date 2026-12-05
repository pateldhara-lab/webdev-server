// Loads the JSON files in Kambaz/Database into MongoDB.
// Only fills a collection that is empty, so it is safe to run more than once.
// Usage:  npm run seed            (local database)
//         DATABASE_CONNECTION_STRING="mongodb+srv://..." npm run seed   (Atlas)
import "dotenv/config";
import mongoose from "mongoose";
import users from "./Kambaz/Database/users.json";
import courses from "./Kambaz/Database/courses.json";
import modules from "./Kambaz/Database/modules.json";
import assignments from "./Kambaz/Database/assignments.json";
import enrollments from "./Kambaz/Database/enrollments.json";
import UserModel from "./Kambaz/Users/model";
import CourseModel from "./Kambaz/Courses/model";
import ModuleModel from "./Kambaz/Modules/model";
import AssignmentModel from "./Kambaz/Assignments/model";
import EnrollmentModel from "./Kambaz/Enrollments/model";

const uri = process.env.DATABASE_CONNECTION_STRING || "mongodb://127.0.0.1:27017/kambaz";

async function load(name: string, model: any, docs: any[]) {
  const count = await model.countDocuments();
  if (count > 0) {
    console.log(`${name}: already has ${count} documents, skipped`);
    return;
  }
  await model.insertMany(docs);
  console.log(`${name}: inserted ${docs.length} documents`);
}

async function main() {
  await mongoose.connect(uri);
  console.log(`Connected to database "${mongoose.connection.name}"`);
  await load("users", UserModel, users);
  await load("courses", CourseModel, courses);
  await load("modules", ModuleModel, modules);
  await load("assignments", AssignmentModel, assignments);
  await load("enrollments", EnrollmentModel, enrollments);
  await mongoose.disconnect();
}
main().catch((error) => {
  console.error("Seed failed:", error.message);
  process.exit(1);
});
