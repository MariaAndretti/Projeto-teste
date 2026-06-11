const database = require('../config/database')
const {DataTypes} = require("sequelize")


const User = database.define("User", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
     email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
     },

        accessKey: {
        type: DataTypes.STRING,
        allowNull: false
     },
     timeLife: {type: DataTypes.DATE},
     token: {type: DataTypes.STRING}

},
   {
    tableName: 'users',
    timestamp: true
   }
)

/*const Tarefa = database.define("Tarefa", {
   id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
   },
   user: {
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

User.sync({alter: true})*/

module.exports = User