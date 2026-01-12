import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Pages/Home";
import Login from "./Pages/Auth/Login";
import Register from "./Pages/Auth/Register";
import NotFound from "./Pages/NotFound";
import AppLayout from "./Layouts/AppLayout";
import { Toaster } from "react-hot-toast";
import Header2 from "./Components/Header2";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Home />} />
        </Route>

      <Route path="/Header2" element = {<Header2/>}/> 
      
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

    
        <Route path="*" element={<NotFound />} />
      </Routes>
       <Toaster position = "top-center"/>
    </BrowserRouter>
   
  );
}

export default App;
