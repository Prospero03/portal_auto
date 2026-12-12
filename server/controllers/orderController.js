const { Order } = require("../models/models");

class OrderController{
    async store(req,res){
        const {user} = req
        const {name, date_order, data_start, delivery, payment} = req.body
        const order = await Order.create({
            userId: user.id,
            name: name,
            date_order: date_order,
            data_start:data_start, 
            delivery:delivery, 
            payment:payment
        })
        await order.save()
        return res.status(200).json({success:true, message: 'заявка отправлена'})
    }
    async index(req,res){
        const {user} = req
        const orders = await Order.findAll({
            where:{userId:user.id},
            order:['createdAt', 'DESC']
        })
        return res.status(200).json({success:true, data: orders})
    }
    async show(req,res){
        const {id} = req.params
        const order = await Order.findByPk(id)
        return res.status(200).json({success:true, data: order})
    }
    async update(req,res){
        const {id} = req.params
        const {status} = req.body
        const order = await Order.findByPk(id)
        order.status = status
        await order.save()
        return res.status(200).json({success:true, data: order})
    }
}

module.exports = new OrderController()