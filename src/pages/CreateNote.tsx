import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addNote, deleteNote } from "../store/slices/NotesSlice";
import type { RootState } from "../types/storeType";
import type { NoteType } from "../types/NoteSliceType";

export const CreateNote = () => {
  const [titleUser, setTitleUser] = useState<string>("");
  const [descUser, setDescUser] = useState<string>("");

  const dispatch = useDispatch();
  const notes = useSelector((state: RootState) => state.notesReducer.notesList);

  const handleAddNote = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (!titleUser.trim() || !descUser.trim()) return;

    const newNote: NoteType = {
      id: crypto.randomUUID(),
      title: titleUser,
      description: descUser,
    };

    dispatch(addNote(newNote));
    setTitleUser("");
    setDescUser("");
  };

  const handleDelete = (id: string) => {
    dispatch(deleteNote(id));
  };

  return (
    <>
      <h1>Gestor de Notas</h1>

      <form>
        <input
          type="text"
          placeholder="Título"
          value={titleUser}
          onChange={(e) => setTitleUser(e.target.value)}
        />
        <input
          type="text"
          placeholder="Descripción"
          value={descUser}
          onChange={(e) => setDescUser(e.target.value)}
        />
        <button onClick={(e) => handleAddNote(e)}>Agregar nota</button>
      </form>

      <section>
        {notes.map((note: NoteType) => (
          <div key={note.id}>
            <h2>{note.title}</h2>
            <p>{note.description}</p>
            <button onClick={() => handleDelete(note.id)}>Eliminar</button>
          </div>
        ))}
      </section>
    </>
  );
};
