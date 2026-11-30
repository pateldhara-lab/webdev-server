export default function PathParameters(app: any) {
  const add = (req: any, res: any) => {
    const { a, b } = req.params;
    res.send((parseInt(a) + parseInt(b)).toString());
  };
  const subtract = (req: any, res: any) => {
    const { a, b } = req.params;
    res.send((parseInt(a) - parseInt(b)).toString());
  };
  const multiply = (req: any, res: any) => {
    const { a, b } = req.params;
    res.send((parseInt(a) * parseInt(b)).toString());
  };
  const divide = (req: any, res: any) => {
    const { a, b } = req.params;
    const d = parseInt(b);
    if (d === 0) {
      res.status(400).send("Cannot divide by zero");
      return;
    }
    res.send((parseInt(a) / d).toString());
  };
  app.get("/lab5/add/:a/:b", add);
  app.get("/lab5/subtract/:a/:b", subtract);
  app.get("/lab5/multiply/:a/:b", multiply);
  app.get("/lab5/divide/:a/:b", divide);
}
