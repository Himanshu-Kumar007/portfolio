import express from "express"

import Details from "../model/hireme.model.js"
import { error } from "node:console";

export const hireme = async (req, res)=>{
    try {
        const{company , position , salary , email} = req.body;

        if (!company || !position || !email){
            res.status(409).json({
                success:false,
                 msg:"Fill the details"
            })
            msg:"Fill the details"
        }

        const details = await Details.create({
            company,
            position, 
            salary, 
            email
            
        });
        res.status(200).json({
            success:true,
            msg:"Details has been sent"
        })
    } catch (error) {
         res.status(500).json({
            successs: false,
            msg: error.message
        });

        
    }
}