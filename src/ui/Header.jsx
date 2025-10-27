import { Link } from "react-router-dom";
import Search from "./Search";
import Username from "../features/user/Username";

const Header = () => {
  return (
    <header className="flex items-center justify-between border-b border-stone-400 bg-yellow-400 px-4 py-3 sm:px-6">
      <Link to={"/"} className="tracking-widest">
        🍕 Pizzo Co.
      </Link>
      <Search />
      <Username />
    </header>
  );
};

export default Header;
