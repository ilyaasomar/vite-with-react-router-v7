import { Link } from "react-router";

const Navbar = () => {
  return (
    <div className="flex w-full container mx-auto px-4 py-2 max-w-6xl">
      <nav className="flex w-full justify-between items-center mt-3">
        {/* logo section */}
        <div className="logo">
          {" "}
          <p className="text-xl font-bold">MyApp</p>
        </div>
        {/* navigation links */}
        <ul className="flex space-x-4 ">
          <li className="font-medium text-md hover:text-blue-600">
            <Link to="/">Home</Link>
          </li>
          <li className="font-medium text-md hover:text-blue-600">
            <Link to="/about">About</Link>
          </li>
          <li className="font-medium text-md hover:text-blue-600">
            <Link to="/contact">Contact</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Navbar;
