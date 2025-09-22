
const Question=require('../models/Question');
const express=require('express');
const router=express.Router();


    router .post('/',async(req,res)=>{
        const question=await new Question(req.body);
        question.save();
        return res.json({message:"Question Added Successfully"});
    })
    router.get('/',async(req,res)=>{
        const question=await Question.find().populate('subject','name');
        return res.json({data:question})
        // return res.json("Api Called successfully");
    })
    
    router.delete('/:id', async (req, res) => {
      try {
        const { id } = req.params;
        await Question.findByIdAndDelete(id);
        return res.json({ message: "Deleted successfully" });
      } catch (err) {
        console.error("Error deleting session:", err);
        return res.status(500).json({ error: "Failed to delete session" });
      }
    });
    
    router.put('/:id',async(req,res)=>{
      const {id} = req.params
      const question = await Question.findByIdAndUpdate(id,req.body);
      return res.json({message:"update Successfully"});
    })

    module.exports=router

