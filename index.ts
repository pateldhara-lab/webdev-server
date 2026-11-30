import "dotenv/config";
import express from "express";
import cors from "cors";
import session from "express-session";
import Hello from "./Hello";
import Lab5 from "./Lab5/index";
import db from "./Kambaz/Database";
import UserRoutes from "./Kambaz/Users/routes";
import CourseRoutes from "./Kambaz/Courses/routes";
import ModuleRoutes from "./Kambaz/Modules/routes";
import AssignmentRoutes from "./Kambaz/Assignments/routes";
import EnrollmentRoutes from "./Kambaz/Enrollments/routes";

const app = express();

// Allow the configured client, localhost, and this project's Vercel deployments
// (production and per-branch previews such as webdev-client-git-a5-...vercel.app).
const allowedOrigin = (origin: string | undefined) => {
  if (!origin) return true;
  if (origin === (process.env.CLIENT_URL || "http://localhost:3000")) return true;
  if (origin === "http://localhost:3000") return true;
  try {
    const host = new URL(origin).hostname;
    return host.endsWith(".vercel.app") && host.startsWith("webdev-client");
  } catch {
    return false;
  }
};
app.use(
  cors({
    credentials: true,
    origin: (origin, cb) => cb(null, allowedOrigin(origin)),
  })
);

const sessionOptions: any = {
  secret: process.env.SESSION_SECRET || "kambaz",
  resave: false,
  saveUninitialized: false,
};
if (process.env.SERVER_ENV !== "development") {
  app.set("trust proxy", 1);
  sessionOptions.proxy = true;
  sessionOptions.cookie = { sameSite: "none", secure: true };
}
app.use(session(sessionOptions));
app.use(express.json());

Lab5(app);
Hello(app);
UserRoutes(app, db);
CourseRoutes(app, db);
ModuleRoutes(app, db);
AssignmentRoutes(app, db);
EnrollmentRoutes(app, db);

app.listen(process.env.PORT || 4000);
