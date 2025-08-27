import {DataTypes} from "sequelize";

export const createUserModel= async(sequalize)=>{

    const User = sequalize.define('User',{
    name:{
        type:DataTypes.STRING,
        allowNull: false,
    },
    email:{
        type:DataTypes.STRING,
        allowNull: false,
        isLowerCase: true,
        unique:true,

    },
   designation:{
        type:DataTypes.STRING,
        allowNull: false,
    },
    empId:{
        type:DataTypes.STRING,
        allowNull: false,
                unique:true,

    }
})
return User;
}

