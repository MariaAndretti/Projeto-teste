const database = require('../config/database')
const {DataTypes} = require("sequelize")

const Tarefa = database.define("Tarefa", {
   id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
   },
   name: {
      type: DataTypes.STRING,
      allowNull: false

   },
   status: {
      type: DataTypes.STRING,
      allowNull: false
   },
   data_criacao: {
      type: DataTypes.DATE,
      allowNull: false
   },
   data_criacao: {
      type: DataTypes.DATE,
      allowNull:false
   }
   
},  
    {
    tableName: 'tarefas',
    timestamp: true
   }

)

Tarefa.sync({alter: true})

module.exports = Tarefa