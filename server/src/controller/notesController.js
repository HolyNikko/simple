const Notes = require("../models/notesModel");


const getNotes = (req, res) => {
  Notes.getAllNotes((err, data) => {
    
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(data);
  });
};



const getaNote = (req, res) => {
const { id } = req.params;
  Notes.getaNote(id, (err, data) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(data);
  });
};





const createNote = (req, res) => {
  const { title, content } = req.body;

  
  if (!title || !content) {
    return res.status(400).json({
      message: "Title and content are required",
    });
  }

  //sending data to model
  Notes.createNote(title, content, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    // 3️⃣ SUCCESS RESPONSE (THIS WAS MISSING)
    res.status(201).json({
      message: "Note created successfully",
      noteId: result.insertId,
    });

  });

};  
    
const updateNote = (req, res) => {

    const {id} = req.params;
    const {title, content} = req.body;

    if (!title || !content) {
        return res.status(400).json({
            message: "Title and content are required",
        });
    }


    Notes.updateNote(id, title, content, (err, result) => {
        if (err){
            return res.status(500).json({ error: err.message });

        }

        res.status(200).json({
            message: "Note updated successfully",
        });
    });







};







module.exports = {
  getNotes, createNote, updateNote, getaNote
};
