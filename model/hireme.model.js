import mongoose from "mongoose";

const details = new mongoose.Schema({

    company:{
        type: String,
        required: true,
        trim:true
    },

    position:{
        type: String,
        required: true,
        trim:true
    },

    salary:{
        type:String,
        trim:true
    },

    email:{
        type: String,
        required: true,
        unique: true,
    }
})

const Details = mongoose.model("Details", details)

export default Details