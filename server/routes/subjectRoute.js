const express=require('express');
const router=express.Router();
const Subject=require("../models/Subject");
router.get('/', async (req, res) => {
  try {
    const subject = await Subject.find(); 
    return res.json({ data: subject });
  } catch (err) {
    console.error("Error fetching subject:", err);
    return res.status(500).json({ error: "Failed to fetch subject" });
  }
});
router.post('/', async (req, res) => {
    try {
        const subject = new Subject(req.body);
        await subject.save();
        return res.json({ message: "Subject added successfully" });
    } catch (err) {
        console.error("Error saving subject:", err);
        return res.status(500).json({ error: "Failed to save subject" });
    }
});

router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await Subject.findByIdAndDelete(id);
    return res.json({ message: "Deleted successfully" });
  } catch (err) {
    console.error("Error deleting subject:", err);
    return res.status(500).json({ error: "Failed to delete subject" });
  }
});

router.put('/:id',async(req,res)=>{
  const {id} = req.params
  const subject = await Subject.findByIdAndUpdate(id,req.body);
  return res.json({message:"update Successfully"});
})
module.exports=router;