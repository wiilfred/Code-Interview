import { Router } from "express";
import pool from "../db.js";

const routes = Router();

//create employee
 routes.post("/", async(req,res) => {
try{
const {employee_name,email,department} = req.body;
const newEmployee = await pool.query(
"INSERT INTO employee(employee_name,email,department) VALUES ($1,$2,$3) RETURNING *")
[employee_name,email,department]

res.json(newEmployee.rows[0])
} catch (err){
    console.error(err.message);
    res.status(500).send("Server Error");
}
})


export default routes;