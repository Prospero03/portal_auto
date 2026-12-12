const { DataTypes } = require("sequelize");
const database = require("../database/database");


const User = database.define('users', {
    id:{type:DataTypes.INTEGER, primaryKey:true, autoIncrement:true},
    login:{type: DataTypes.STRING}, 
    password:{type: DataTypes.STRING},
    full_name:{type: DataTypes.STRING},
    phone:{type: DataTypes.STRING},
    email:{type: DataTypes.STRING},
    role:{type: DataTypes.ENUM('user','admin'), defaultValue:'user'},
})

const Order = database.define('orders', {
    id:{type:DataTypes.INTEGER, primaryKey:true, autoIncrement:true},
    name:{type:DataTypes.STRING},
    date_order:{type:DataTypes.DATE},
    date_start:{type:DataTypes.DATE},
    delivery: {type:DataTypes.ENUM('самовывоз', 'доставка по адресу')},
    payment: {type:DataTypes.ENUM('при получении', 'переводом по СБП')},
    status:{type:DataTypes.ENUM('Новая', 'Машина назначена', 'Завершено'), defaultValue:'Новая'},
})

const Review = database.define('reviews', {
    id:{type:DataTypes.INTEGER, primaryKey:true, autoIncrement:true},
    text:{type:DataTypes.TEXT},
    rating:{type:DataTypes.INTEGER}
})

User.hasMany(Order)
Order.belongsTo(User)

User.hasMany(Review)
Review.belongsTo(User)

Order.hasOne(Review)
Review.belongsTo(Order)

module.exports = {
    User,
    Order,
    Review
}
