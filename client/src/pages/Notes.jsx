import {useEffect, useState} from "react";
import {getaNote, updateNote, createNote, getAllNotes} from "../services/api";


const Notes = () => {

    const [notes, setNotes] = useState([]);
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");


    // fetch notes on page load
    useEffect(() =>{
        fetchNotes();
    }, []);

    const fetchNotes = async () => {
        const res = await getAllNotes();
        setNotes(res.data);
    };
    const handleSubmit =async (e) => {
        e.preventDefault();


        await createNote({title, content});
        setTitle("");
        setContent("");
        fetchNotes();

    };

    return(
        <div className="container">
            <form onSubmit={handleSubmit} className="note-form">
                <input
                    placeholder="Title"
                    value={title}
                    onChange= {(e) => setTitle (e.target.value)}
                />
                <textarea
                    placeholder="Content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                />


                <button>Add Note</button>

            </form>


            <div className="notes">
                {notes.map((note) =>  (
                    <div key={note.id} className = "note-card">
                            <h3>{note.tittle}</h3>
                            <p>{note.content}</p>
                    </div>
                ))}

            </div>
        </div>
    )



};

export default Notes;