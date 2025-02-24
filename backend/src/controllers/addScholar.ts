import Scholarship from "../models/scholarship";

const addScholar = async (req, res) => {
    try {
        const response = req.body;
        await Scholarship.create(response);
        return res.status(200).json({ message: "Scholarship added successfully" });
    } catch (error) {
        return res.status(500).json({ message: "Failed to add scholarship", error: error.message });
    }
};

export default addScholar; // Fix export syntax
