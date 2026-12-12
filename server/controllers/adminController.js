class adminController{
    async dashboard(req,res){
        const {user} = req
        return res.status(200).json({success:true, data:user})
    }
}

module.exports = new adminController()