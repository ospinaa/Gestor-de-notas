import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { NotesSliceType, NoteType } from "../../types/NoteSliceType";

const initialState: NotesSliceType = {
  notesList: [],
};

const NotesSlice = createSlice({
  name: "notes",
  initialState,
  reducers: {
    addNote: (state: NotesSliceType, action: PayloadAction<NoteType>) => {
      state.notesList.push(action.payload);
    },
    deleteNote: (state: NotesSliceType, action: PayloadAction<string>) => {
      state.notesList = state.notesList.filter(
        (note: NoteType) => note.id !== action.payload,
      );
    },
  },
});

export const { addNote, deleteNote } = NotesSlice.actions;
export default NotesSlice.reducer;
