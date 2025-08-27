import { Sequelize } from "sequelize";
import { createUserModel } from "../model/userSchema.js";

const sequalize = new Sequelize("postgres", "postgres", "argusadmin",{
    host: 'localhost',
    dialect :'postgres'
})

let UserModel = null;

const connection = async()=>{
    try {
        await sequalize.authenticate();
        console.log("Connection has been established successfully");
        UserModel = await createUserModel(sequalize)
        await sequalize.sync()
        console.log('databse synced')    
    } catch (error) {
        console.log('Unable to connect with the databse', error);
        
    }
}

export{
    connection,
    UserModel
}