import {
  HashRouter as Router,
  Routes,
  Route
} from "react-router-dom";
import Home from "./pages/Home";
import Work from "./pages/Work";
import WorkInfo from "./pages/WorkInfo";

import './App.css'

function App() {


  return (
    <div>
     <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Work/>}/>
        <Route path="/projects/:projectName" element={<WorkInfo/>}/>

      </Routes>
     </Router>
    </div>
  )
}

export default App
