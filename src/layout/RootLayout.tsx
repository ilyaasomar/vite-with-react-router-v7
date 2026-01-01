import { Outlet } from "react-router";
import Navbar from "../components/Navbar";

const RootLayout = () => {
  return (
    <div className="">
      <Navbar />
      <div className="container mx-auto px-4 py-6 max-w-6xl">
        {/* Content will be rendered here */}
        <Outlet />
      </div>
    </div>
  );
};

export default RootLayout;
