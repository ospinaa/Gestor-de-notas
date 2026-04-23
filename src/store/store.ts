import { configureStore } from "@reduxjs/toolkit";
import NotesReducer from "./slices/NotesSlice";
import TasksReducer from "./slices/TasksSlice";
import AuthReducer from "./slices/AuthSlice";

export const storeRedux = configureStore({
  reducer: {
    notesReducer: NotesReducer,
    tasksReducer: TasksReducer,
    authReducer: AuthReducer,
  },
});

export type RootState = ReturnType<typeof storeRedux.getState>;
export type AppDispatch = typeof storeRedux.dispatch;
