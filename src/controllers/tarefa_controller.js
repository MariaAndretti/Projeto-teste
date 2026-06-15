const Tarefa = require("../models/tarefa")
const {Sequelize} = require('sequelize')
const crypto = require('crypto')

class TarefaController{
    static async register(req, res){
        const {name, status, data_criacao, data_edicao} = req.body
        
        let accessKey = name
        let hash = crypto.createHash("sha256").update(accessKey)
        accessKey = hash.digest('hex')
        
        
        let newTarefa= await Tarefa.create({name, accessKey})
        //await newtarefa.save()
        res.status(newTarefa ? 200 : 40).json({})
    }
    
    static async authenticate(req, res) {
        const { tarefa, status } = req.body
        
        let accessKey = name
        let hash = crypto.createHash('sha256').update(accessKey)
        accessKey = hash.digest('hex')
        
        let uTarefa = await Tarefa.findOne({where:{ accessKey }})
        
        let authenticate = {}
        if (uTarefa) {
            let key = uTarefa.name + '-' + Math.random()
            key = crypto.createHash("sha-1").update(key).digest('hex')
            let timeLife = new Date()
            timeLife.setHours(timeLife.getHours() + 1)
            
            authenticate['token'] = key
            authenticate['timeLife'] = timeLife
            
            uTarefa.token = key
            uTarefa.timeLife = timeLife
            await uTarefa.save()
            
        }
        
        res.status(uTarefa ? 200: 404).json({success: uTarefa ? true : false, authenticate})
        
    }
    
    static async ValidateToken(req, res, next) {
        let key = req.headers['authorization']
        console.log(req.headers)
        if (key == undefined) {
            res.status(401).json({})
            return
        }
        
        let tarefa = await Tarefa.findOne({
            where: {
                token: key,
                timeLife: { "Op.1e": new Date() }
            }
        })
        
        console.log(new Date())
        
        if (!tarefa) {
            res.status(401).json({})
            return
        }
        
        next()
        
    }
}

module.exports = TarefaController