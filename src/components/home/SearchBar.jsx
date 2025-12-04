import React, { useState } from "react";
import { CiSearch } from "react-icons/ci";

const SearchBar = ({ onSearch }) => {
  const [search, setSearch] = useState("");

  const handleChange = (e) => {
    setSearch(e.target.value);
    onSearch(e.target.value);
  };

  return (
    <section>
      <div className="w-full relative">
        <input
          className="w-full text-[#a7a7a7] !border-1 border-[#565670]  !rounded-[5px] h-[40px] placeholder:text-[#a7a7a7] !pl-10 focus:outline-1 focus:!outline-[#a7a7a7]"
          type="search"
          placeholder="Search here..."
          value={search}
          onChange={handleChange}
        />
        <div className="absolute left-3 top-[10%] translate-y-[50%] !text-[#fff]">
          <CiSearch />
        </div>
      </div>
    </section>
  );
};

export default React.memo(SearchBar);
