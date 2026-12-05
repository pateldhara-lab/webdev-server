import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import session from "express-session";
import Hello from "./Hello";
import Lab5 from "./Lab5/index";
import Lab6 from "./Lab6/index";
import UserRoutes from "./Kambaz/Users/routes";
import CourseRoutes from "./Kambaz/Courses/routes";
import ModuleRoutes from "./Kambaz/Modules/routes";
import AssignmentRoutes from "./Kambaz/Assignments/routes";

const CONNECTION_STRING =
  process.env.DATABASE_CONNECTION_STRING || "mongodb://127.0.0.1:27017/kambaz";
mongoose
  .connect(CONNECTION_STRING)
  .then(() => console.log("MongoDB connected"))
  .catch((error) => console.error("MongoDB connection failed:", error.message));

const app = express();

// Express 4 does not catch errors thrown inside async route handlers, so forward them.
for (const method of ["get", "post", "put", "delete"] as const) {
  const original = (app as any)[method].bind(app);
  (app as any)[method] = (path: any, ...handlers: any[]) => {
    if (handlers.length === 0) return original(path); // app.get("setting")
    return original(
      path,
      ...handlers.map((h) =>
        typeof h === "function" && h.length < 4
          ? (req: any, res: any, next: any) =>
              Promise.resolve(h(req, res, next)).catch(next)
          : h
      )
    );
  };
}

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
Lab6(app);
UserRoutes(app);
CourseRoutes(app);
ModuleRoutes(app);
AssignmentRoutes(app);

app.use((error: any, req: any, res: any, next: any) => {
  console.error(error);
  res.status(500).json({ message: error?.message ?? "Server error" });
});

app.listen(process.env.PORT || 4000);
