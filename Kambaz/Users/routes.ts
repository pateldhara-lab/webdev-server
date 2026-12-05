import UsersDao from "./dao";
import EnrollmentsDao from "../Enrollments/dao";

// Never send the password back to the browser.
const safe = (user: any) => {
  if (!user) return user;
  const plain = typeof user.toObject === "function" ? user.toObject() : { ...user };
  delete plain.password;
  delete plain.__v;
  return plain;
};

export default function UserRoutes(app: any) {
  const dao = UsersDao();
  const enrollmentsDao = EnrollmentsDao();

  const signup = async (req: any, res: any) => {
    const { username, password } = req.body ?? {};
    if (!username || !password) {
      res.status(400).json({ message: "Username and password are required" });
      return;
    }
    const user = await dao.findUserByUsername(username);
    if (user) {
      res.status(400).json({ message: "Username already taken" });
      return;
    }
    const currentUser = safe(await dao.createUser(req.body));
    req.session["currentUser"] = currentUser;
    res.json(currentUser);
  };

  const signin = async (req: any, res: any) => {
    const { username, password } = req.body ?? {};
    const user = await dao.findUserByCredentials(username, password);
    if (user) {
      const currentUser = safe(user);
      req.session["currentUser"] = currentUser;
      res.json(currentUser);
    } else {
      res.status(401).json({ message: "Unable to login. Try again later." });
    }
  };

  const signout = (req: any, res: any) => {
    req.session.destroy();
    res.sendStatus(200);
  };

  const profile = (req: any, res: any) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    res.json(currentUser);
  };

  const findAllUsers = async (req: any, res: any) => {
    const { role, name } = req.query;
    if (role) {
      res.json((await dao.findUsersByRole(String(role))).map(safe));
      return;
    }
    if (name) {
      res.json((await dao.findUsersByPartialName(String(name))).map(safe));
      return;
    }
    res.json((await dao.findAllUsers()).map(safe));
  };

  const findUserById = async (req: any, res: any) => {
    const user = await dao.findUserById(req.params.userId);
    if (!user) {
      res.sendStatus(404);
      return;
    }
    res.json(safe(user));
  };

  const createUser = async (req: any, res: any) => {
    const { username, password } = req.body ?? {};
    if (!username || !password) {
      res.status(400).json({ message: "Username and password are required" });
      return;
    }
    if (await dao.findUserByUsername(username)) {
      res.status(400).json({ message: "Username already taken" });
      return;
    }
    res.json(safe(await dao.createUser(req.body)));
  };

  const updateUser = async (req: any, res: any) => {
    const { userId } = req.params;
    await dao.updateUser(userId, req.body);
    const updated = safe(await dao.findUserById(userId));
    const sessionUser = req.session["currentUser"];
    if (updated && sessionUser && sessionUser._id === userId) {
      req.session["currentUser"] = updated;
    }
    res.json(updated);
  };

  const deleteUser = async (req: any, res: any) => {
    await enrollmentsDao.unenrollUserFromAllCourses(req.params.userId);
    const status = await dao.deleteUser(req.params.userId);
    res.json(status);
  };

  app.post("/api/users/signup", signup);
  app.post("/api/users/signin", signin);
  app.post("/api/users/signout", signout);
  app.get("/api/users/profile", profile);
  app.get("/api/users", findAllUsers);
  app.post("/api/users", createUser);
  app.get("/api/users/:userId", findUserById);
  app.put("/api/users/:userId", updateUser);
  app.delete("/api/users/:userId", deleteUser);
}
