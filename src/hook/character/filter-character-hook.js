import React, { useState } from "react";

const FilterCharacterHook = (character) => {
  const [filteredCharacters, setFilteredCharacters] = useState([]);
  const [searchText, setSearchText] = useState("");
  const handleSearch = (text) => {
    setSearchText(text);
    if (!text) {
      setFilteredCharacters([]);
      return;
    }
    const filtered = character?.data?.results.filter((item) =>
      item.name.toLowerCase().includes(text.toLowerCase())
    );
    setFilteredCharacters(filtered);
  };
  return [handleSearch, filteredCharacters, searchText];
};

export default FilterCharacterHook;
