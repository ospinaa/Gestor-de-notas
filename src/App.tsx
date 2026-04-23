import "./App.css";
import { CreateNote } from "./pages/CreateNote";
import { Sidebar } from "./pages/Sidebar";

function App() {
  return (
    <>
      <Sidebar />
      <CreateNote />
    </>
  );
}

export default App;