export default function Hello(app: any) {
  app.get("/", (req: any, res: any) => {
    res.send("Welcome to Full Stack Development!");
  });
}
