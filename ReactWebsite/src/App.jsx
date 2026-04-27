import { Route,Routes } from "react-router-dom";
import Home from "./pages/Home";
import Agence from "./pages/Agence";
import Projets from "./pages/Projets";
import FullScreen from "./components/Nav/FullScreen";
import { useLocation } from "react-router-dom";
import Navbar from "./components/Nav/navbar";

const App = () => {
  return (
    <div>
      <Navbar />
      <FullScreen />
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/agence" element={<Agence />}/>
        <Route path="/projets" element={<Projets />}/> 
      </Routes>
    </div>
  );
};

export default App; 