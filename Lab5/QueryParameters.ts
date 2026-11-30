export default function QueryParameters(app: any) {
  const calculator = (req: any, res: any) => {
    const { a, b, operation } = req.query;
    const x = parseInt(a as string);
    const y = parseInt(b as string);
    let result: number | string = 0;
    switch (operation) {
      case "add":
        result = x + y;
        break;
      case "subtract":
        result = x - y;
        break;
      case "multiply":
        result = x * y;
        break;
      case "divide":
        result = y === 0 ? "Cannot divide by zero" : x / y;
        break;
      default:
        result = "Invalid operation";
    }
    res.send(result.toString());
  };
  app.get("/lab5/calculator", calculator);
}
