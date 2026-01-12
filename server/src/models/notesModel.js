const connection_db = require("../config/db");
const { getNotes } = require("../controller/notesController");

const getAllNotes = (callback) => {
  connection_db.query("SELECT * FROM notes", (err, results) => {
    if (err) return callback(err);
    callback(null, results);
  });
};


const getaNote = (id, callback) => {

  const selectNote = `SELECT * FROM notes WHERE id = ?`;
   connection_db.query(selectNote, [id], (err, results) => {

    if (err) return callback(err);
    callback(null, results);
  });
};


const createNote = (title, content, callback) => {
 const sqlcreate = 'INSERT INTO notes (title, content)  VALUES (?,?)';
    connection_db.query(sqlcreate, [title, content], (err,result) => {
        if (err) return callback(err);

        callback(null,result);
});
};  

/**
 * Update a note by ID
 * @param {number} id - note ID
 * @param {string} title - new title
 * @param {string} content - new content
 * @param {function} callback - returns result or error
 */

const updateNote =  (id, title, content, callback) => {
    const sqlUpdate = `UPDATE notes SET title = ?, content = ?, updated_at = NOW() WHERE id = ?`;

    // connect to database
    connection_db.query(sqlUpdate, [title, content, id], (err, result) => {
        if (err) return callback(err);
        callback(null, result);

    });
};


module.exports = {
  getAllNotes, createNote, updateNote, getaNote
};
