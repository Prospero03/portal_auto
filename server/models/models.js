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

module.exports = {
    User
}

// TODO
// логин латиница + цифры 6
// пароль 8 
// фио кирил + пробелы
// телефон 8(XXX)XXX-XX-XX)
// email формат email
// все обязательны
// кнопка "создать пользователя"