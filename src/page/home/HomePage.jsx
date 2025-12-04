import React from "react";
import SearchBar from "../../components/home/SearchBar";
import CaracterList from "../../components/home/CaracterList";
import GetAllCaracterHook from "../../hook/character/get-all-caracter-hook.js";
import FilterCharacterHook from "../../hook/character/filter-character-hook.js";

const HomePage = () => {
  const [character, loading, fetchNextPage, nextPage] = GetAllCaracterHook();
  const [handleSearch, filteredCharacters, searchText] =
    FilterCharacterHook(character);

  return (
    <section className="bg-[#1A1A2E] py-3">
      <div className="container">
        <div className="">
          <h2 className="py-4 text-white !text-[19px] !font-[900] border-b-1 border-[#565670]">
            Character List
          </h2>
        </div>

        <SearchBar onSearch={handleSearch} />

        <CaracterList
          loading={loading}
          character={
            filteredCharacters.length > 0
              ? { data: { results: filteredCharacters } }
              : filteredCharacters.length === 0 && searchText
              ? { data: { results: [] } }
              : character
          }
        />

        {nextPage && (
          <div className="text-center py-4">
            <button
              onClick={fetchNextPage}
              className="px-4 py-2 bg-[#4C4C7A] text-white rounded-md"
            >
              {loading ? "Loading..." : "Load More"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default React.memo(HomePage);
