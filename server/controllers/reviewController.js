const { Review, Order } = require("../models/models")

class reviewController{
    async store(req,res){
        const {user} = req
        const {text, rating} = req.body
        const order = await Order.findOne({
            where:{userId: user.id}
        })
        const review = await Review.create({
            userId: user.id,
            orderId: order.id,
            text: text,
            rating: rating
        })
        await review.save()
        return res.status(200).json({success:true, message: 'отзыв оставлен'})
    }
    async index(req,res){
        const {user} = req
        const reviews = await Review.findAll({
            where:{userId:user.id},
            order:[['createdAt', 'DESC']]
        })
        return res.status(200).json({success:true, data: reviews})
    }
}

module.exports = new reviewController()
