const { User } = require("../models/models")
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

class userController{
    async register(req,res){
        const {login, password, full_name, phone, email} = req.body
        if(!login || !password || !full_name || !phone || !email){
            return res.status(400).json({success:false, error: 'введите все данные'})
        }
        const existingUser = await User.findOne({
            where: {login}
        })
        if(existingUser){
             return res.status(400).json({success:false, error: 'пользователь уже существует'})
        }

        const formatLogin = /^[A-Za-z\d]+$/
        if(!formatLogin.test(login)){
            return res.status(400).json({success:false, error: 'логин поддерживает: латиница и цифры'})
        }
        if(login.length < 6){
            return res.status(400).json({success:false, error: 'логин не меньше 6 символов'})
        }

        if(password.length < 8){
            return res.status(400).json({success:false, error: 'пароль не меньше 8 символов'})
        }

        const formatFullName = /^[А-Яа-яЁё\s]+$/;
        if(!formatFullName.test(full_name)){
            return res.status(400).json({success:false, error: 'ФИО поддерживает: кириллица и пробелы'})
        }

        const hashPassword = await bcrypt.hash(password, 10)
        const newUser = new User({login, password:hashPassword, full_name, phone, email})
        await newUser.save()

        return res.status(200).json({success:true, message: 'вы успешно зарегистровались'})
    }
    async login(req,res){
        const {login, password} = req.body
        if(!login || !password){
            return res.status(400).json({success:false, error: 'введите все данные'})
        }
        const existingUser = await User.findOne({
            where: {login}
        })
        if(!existingUser){
             return res.status(400).json({success:false, error: 'неверный логин'})
        }

        const comparePassword = await bcrypt.compare(password, existingUser.password)
        if(!comparePassword){
            return res.status(400).json({success:false, error: 'неверный пароль'})
        }

        const token = jwt.sign(
            {id: existingUser.id},
            process.env.JWT_SECRET,
            {expiresIn: '30d'}
        )

        res.cookie('ApiToken', token, {
            httpOnly: true,
            sameSite: 'None',
            secure: true,
            maxAge: 30 * 24 * 60 * 60 * 1000
        })

        return res.status(200).json({success:true, message: 'вы успешно вошли',  role: existingUser.role})
    }
    async cookie(req,res){
        const token = req.cookies.ApiToken
        if(!token){
            return res.status(200).json({success:true, message:false})
        }
        return res.status(200).json({success:true, message:true})
    }
     async profile(req,res){
        const {user} = req
        return res.status(200).json({success:true, data:user})
    }
}

module.exports = new userController()