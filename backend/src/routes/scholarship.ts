import express from "express";
import Scholarship from "../models/scholarship";

const router = express.Router();

// ✅ Fetch all scholarships
router.get("/", async (req, res) => {
  try {
    const scholarships = await Scholarship.find();
    res.json(scholarships);
  } catch (error) {
    console.error("Error fetching scholarships:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

// Fetch single scholarship

router.get("/:id",async(req,res)=>{
  try{
    const scholarship = await Scholarship.findById(req.params.id);
    res.json(scholarship);
  }catch(err){
    console.log("Error in fetching single scholarship",err);
    res.status(500).json({message:"Internal server Error"});
  }
});

// Edit the scholarship
router.put("/:id",async(req,res)=>{
  try{
    const updated = await Scholarship.findByIdAndUpdate(
      req.params.id,
      req.body,
      {new:true,runValidators:true}
    );
    res.json({ message: "Scholarship updated successfully", updated});
  }catch(e){
    console.error("Error updating scholarship",e);
    res.status(500).json({ message: "Internal Server Error" });
  }
})
// Delete the Post
router.delete("/:id",async(req,res)=>{
  const delID = req.params.id;
  try{
    await Scholarship.findByIdAndDelete(delID);
    res.json({ message: `Scholarship with ID ${delID} deleted.` });
  }catch(e){
    res.status(500).json({ e: "Failed to delete scholarship" });
  }
  // console.log("deleted");
});


// Create a new Scholarship
router.post("/add", async (req, res) => {
  try {
    const { domicileState, schemeName, governedBy, link } = req.body;

    const newScholarship = new Scholarship({
      domicileState,
      schemeName,
      governedBy,
      link,
    });

    await newScholarship.save();
    res.status(201).json({ message: "Scholarship added successfully" });

  } catch (e) {
    console.error("Error adding scholarship:", e);
    res.status(500).json({ error: "Internal Server Error" });
  }
});


export default router;