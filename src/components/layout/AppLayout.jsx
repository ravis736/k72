import { Outlet } from "react-router-dom";
import { Navbar } from "../navigation/Navbar";
import { FullScreenNav } from "../navigation/FullScreenNav";
import { Footer } from "./Footer";

export const AppLayout = () => {
  return (
    <>
      <Navbar />
      <FullScreenNav />
      <Outlet />
      <Footer />
    </>
  );
};
