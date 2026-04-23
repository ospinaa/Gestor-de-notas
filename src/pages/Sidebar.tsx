import { useSelector } from "react-redux";
import type { RootState } from "../types/storeType";
import type { NoteType } from "../types/NoteSliceType";

export const Sidebar = () => {
  const notes = useSelector((state: RootState) => state.notesReducer.notesList);

  const totalNotes = notes.length;
  const lastNote: NoteType | null = notes.length > 0 ? notes[notes.length - 1] : null;

  return (
    <aside>
      <h3>Resumen</h3>
      <p>Total de notas: {totalNotes}</p>
      {lastNote ? (
        <p>Última nota: <strong>{lastNote.title}</strong></p>
      ) : (
        <p>No hay notas aún</p>
      )}
    </aside>
  );
};