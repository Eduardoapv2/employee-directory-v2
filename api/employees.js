import express  from "express";
const router = express.Router();
router.use(express.json());
export default router;

import employees, { getEmployeeById, addEmployee, randomEmployee } from "../db/employees.js";

router
  .route("/")
  .get((req, res) => {
    res.status(200).send(employees);
  })
  .post((req, res) => {
    if (!req.body) return res.status(400).send("Request must have a body.");
    const { name } = req.body;
    if (!name) return res.status(400).send("Name have to be provided.");
    const employee = addEmployee(name);
    res.status(201).json(employee);
  })
router.route("/random").get((req, res)=>{
const random = randomEmployee();
console.log(random);
res.json(random); 
})
router.route("/:id").get((req, res) => {
  const { id } = req.params;
  const employee = getEmployeeById(+id);

  if (!employee) return res.status(404).send("Unexistent employee.");
 
  res.send(employee);
})

// // Note: this middleware has to come first! Otherwise, Express will treat
// // "random" as the argument to the `id` parameter of /employees/:id.
// app.route("/employees/random").get((req, res) => {
//   const randomIndex = Math.floor(Math.random() * employees.length);
//   res.send(employees[randomIndex]);
// });