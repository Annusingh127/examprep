const express=require('express')
const router=express.Router();
const Session=require("../models/Session");


router.post('/', async (req, res) => {
    try {
        const session = new Session(req.body);
        await session.save();
        return res.json({ message: "Session added successfully" });
    } catch (err) {
        console.error("Error saving session:", err);
        return res.status(500).json({ error: "Failed to save session" });
    }
});
router.get('/', async (req, res) => {
  try {
    const sessions = await Session.find(); 
    return res.json({ data: sessions });
  } catch (err) {
    console.error("Error fetching sessions:", err);
    return res.status(500).json({ error: "Failed to fetch sessions" });
  }
});


router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await Session.findByIdAndDelete(id);
    return res.json({ message: "Deleted successfully" });
  } catch (err) {
    console.error("Error deleting session:", err);
    return res.status(500).json({ error: "Failed to delete session" });
  }
});

router.put('/:id',async(req,res)=>{
  const {id} = req.params
  const session = await Session.findByIdAndUpdate(id,req.body);
  return res.json({message:"update Successfully"});
})


module.exports=router;