import { Outlet } from "react-router-dom";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import Navbar from "../Components/Navbar";

const AppLayout = () => {
  return (
    <>
      <Header />
      <div className="pt-15">
         <Navbar/>
 
      <Outlet />
      </div>
      <Footer />
    </>
  );
};

export default AppLayout;
