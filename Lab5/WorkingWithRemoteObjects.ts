const assignment: any = {
  id: 1,
  title: "NodeJS Assignment",
  description: "Create a NodeJS server with ExpressJS",
  due: "2021-10-10",
  completed: false,
  score: 0,
};

const moduleObj: any = {
  id: "M101",
  name: "Introduction to Rocket Propulsion",
  description: "Basics of propulsion and rocket motors",
  course: "RS101",
};

export default function WorkingWithRemoteObjects(app: any) {
  const getAssignment = (req: any, res: any) => {
    res.json(assignment);
  };
  const getAssignmentTitle = (req: any, res: any) => {
    res.json(assignment.title);
  };
  const setAssignmentTitle = (req: any, res: any) => {
    assignment.title = req.params.newTitle;
    res.json(assignment);
  };
  const setAssignmentScore = (req: any, res: any) => {
    assignment.score = parseInt(req.params.newScore);
    res.json(assignment);
  };
  const setAssignmentCompleted = (req: any, res: any) => {
    assignment.completed = req.params.newCompleted === "true";
    res.json(assignment);
  };
  const getModule = (req: any, res: any) => {
    res.json(moduleObj);
  };
  const getModuleName = (req: any, res: any) => {
    res.json(moduleObj.name);
  };
  const setModuleName = (req: any, res: any) => {
    moduleObj.name = req.params.newName;
    res.json(moduleObj);
  };
  const setModuleDescription = (req: any, res: any) => {
    moduleObj.description = req.params.newDescription;
    res.json(moduleObj);
  };

  app.get("/lab5/assignment", getAssignment);
  app.get("/lab5/assignment/title", getAssignmentTitle);
  app.get("/lab5/assignment/title/:newTitle", setAssignmentTitle);
  app.get("/lab5/assignment/score/:newScore", setAssignmentScore);
  app.get("/lab5/assignment/completed/:newCompleted", setAssignmentCompleted);
  app.get("/lab5/module", getModule);
  app.get("/lab5/module/name", getModuleName);
  app.get("/lab5/module/name/:newName", setModuleName);
  app.get("/lab5/module/description/:newDescription", setModuleDescription);
}
