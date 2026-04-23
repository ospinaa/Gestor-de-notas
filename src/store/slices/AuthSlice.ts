import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

type AuthState = {
  name: string;
  email: string;
};

const initialState: AuthState = {
  name: "",
  email: "",
};

const AuthSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (
      state: AuthState,
      action: PayloadAction<{ name: string; email: string }>,
    ) => {
      state.name = action.payload.name;
      state.email = action.payload.email;
    },
    clearUser: (state: AuthState) => {
      state.name = "";
      state.email = "";
    },
  },
});

export const { setUser, clearUser } = AuthSlice.actions;
export default AuthSlice.reducer;
