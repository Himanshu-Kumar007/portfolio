import mongoose from "mongoose";

 const database = async ()=>{
    try {
        const db_connect = await mongoose.connect(process.env.dblink)

    console.log("Connected Successfully")
        
    } 
    

    catch (error) {
        console.log("Not Connected")
        
    }

}

export default database