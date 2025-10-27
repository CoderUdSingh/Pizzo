import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Search = () => {
  const [query, setQuery] = useState();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query) return;
    navigate(`/order/${query}`);
    setQuery("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Search the order#..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-28 rounded-full px-3 py-4 text-sm transition-all duration-300 placeholder:text-stone-600 focus:outline-none focus:ring focus:ring-yellow-300 focus:ring-opacity-50 sm:w-60 sm:focus:w-72"
      />
    </form>
  );
};

export default Search;
