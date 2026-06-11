class HomeController{
    static async index(req, res) {
        res.status(200).json({})
    }
}

module.exports = HomeController