import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid";
import TodoModel from "./Todo";

const STATES = ["disconnected", "connected", "connecting", "disconnecting"];

export default function Lab6(app: any) {
  app.get("/lab6/welcome", (req: any, res: any) => {
    res.send("Welcome to Lab 6");
  });

  // Reports whether Mongoose is connected and whether the connection string env var is set.
  app.get("/lab6/status", (req: any, res: any) => {
    const configured = Boolean(process.env.DATABASE_CONNECTION_STRING);
    const readyState = mongoose.connection.readyState;
    const body: any = {
      status: "ok",
      lab: 6,
      mongo: readyState === 1,
      mongoose: STATES[readyState] ?? "unknown",
      readyState,
      database: mongoose.connection.name || null,
      databaseConnectionStringConfigured: configured,
      connectionString: configured ? "configured" : "not set",
    };
    if (!configured) {
      body.note =
        "DATABASE_CONNECTION_STRING is not set; using the local default mongodb://127.0.0.1:27017/kambaz";
    }
    res.json(body);
  });

  // Todos stored in MongoDB.
  app.get("/lab6/todos", async (req: any, res: any) => {
    const { completed } = req.query;
    const filter: any = {};
    if (completed !== undefined) filter.completed = completed === "true";
    res.json(await TodoModel.find(filter));
  });
  app.get("/lab6/todos/:id", async (req: any, res: any) => {
    const todo = await TodoModel.findById(req.params.id);
    if (!todo) {
      res.status(404).json({ message: `Unable to find todo with ID ${req.params.id}` });
      return;
    }
    res.json(todo);
  });
  app.post("/lab6/todos", async (req: any, res: any) => {
    const todo = await TodoModel.create({
      title: "New Todo",
      description: "",
      completed: false,
      ...req.body,
      _id: uuidv4(),
    });
    res.json(todo);
  });
  app.put("/lab6/todos/:id", async (req: any, res: any) => {
    const { _id, ...changes } = req.body ?? {};
    const result = await TodoModel.updateOne({ _id: req.params.id }, { $set: changes });
    if (result.matchedCount === 0) {
      res.status(404).json({ message: `Unable to update todo with ID ${req.params.id}` });
      return;
    }
    res.json(await TodoModel.findById(req.params.id));
  });
  app.delete("/lab6/todos/:id", async (req: any, res: any) => {
    const result = await TodoModel.deleteOne({ _id: req.params.id });
    if (result.deletedCount === 0) {
      res.status(404).json({ message: `Unable to delete todo with ID ${req.params.id}` });
      return;
    }
    res.json({ acknowledged: true, deletedCount: result.deletedCount });
  });
}
