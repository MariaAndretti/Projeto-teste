const { SELECT } = require("sequelize/lib/query-types");
const express = require('express')
const UserController = require("../controllers/user_controller")
const TarefaController = require("../controllers/tarefa_controller")

function Routes(app) {
    app.get("/", (req, res) => { res.status(200).json({}); });
    
    app.post("/register", (req, res) => { UserController.register(req,res) });
    app.post("/authenticate", (req, res) => { UserController.authenticate(req, res) });

    let authRoutes = express.Router()
    authRoutes.use("/auth", UserController.ValidateToken)
    authRoutes.get("/", (req, res) => { AuthController.index(req, res) })

    app.use("/auth", authRoutes )

};

module.exports = Routes