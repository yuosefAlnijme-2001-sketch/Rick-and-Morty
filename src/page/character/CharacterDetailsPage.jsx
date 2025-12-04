import React from "react";
import CharacterImage from "../../components/character/ImageDeatils";
import CharacterText from "../../components/character/TextCharacter";
import { IoIosArrowRoundBack } from "react-icons/io";
import { Link, useParams } from "react-router-dom";
import GetOneCharacterHook from "../../hook/character/get-one-character-hook";
import Loading from "../../components/utlity/Loading";
const CharacterDetails = () => {
  const { id } = useParams();
  const [character, loading] = GetOneCharacterHook(id);

  const data = {
    image: character?.image,
    name: character?.name,
    status: character?.status,
    species: character?.species,
    gender: character?.gender,
    origin: character?.origin?.name,
    location: character?.location?.name,
    episodes: character?.episode || [],
  };

  return (
    <main className="!px-4 sm:!px-6 lg:!px-8 !py-10 lg:!py-16 flex justify-center bg-[#1A1A2E]">
      <div className="w-full !max-w-6xl flex flex-col gap-8">
        <div className="flex justify-between items-center">
          <div className="flex flex-wrap gap-2">
            <Link
              className="!text-gray-500 hover:!text-primary !text-sm !font-medium"
              to="/"
            >
              Home
            </Link>
            <span className="!text-gray-500">/</span>
            <a className="!text-gray-500 hover:!text-primary !text-sm !font-medium">
              Characters
            </a>
            <span className="!text-gray-500">/</span>
            <span className="!text-[#b0b0b0] text-sm !font-medium">
              {data.name}
            </span>
          </div>

          <Link
            className="flex items-center gap-2 !px-4 !py-2 !rounded-lg !text-sm !font-semibold 
                        !bg-gray-200/50 dark:!bg-white/10 hover:!bg-gray-200 dark:hover:!bg-white/20
                        !text-gray-800 dark:!text-gray-100 transition-colors"
            to="/"
          >
            <span className="material-symbols-outlined !text-base">
              <IoIosArrowRoundBack />
            </span>
            Back to list
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-[1fr_2fr] gap-8 lg:gap-12">
          {loading ? (
            <h2 className="text-center !text-[#a7a7a7]">
              <Loading />
            </h2>
          ) : (
            <>
              <CharacterImage image={data?.image} alt={data?.name} />

              <CharacterText
                name={data.name}
                status={data.status}
                species={data.species}
                gender={data.gender}
                origin={data.origin}
                location={data.location}
                episodes={data.episodes}
              />
            </>
          )}
        </div>
      </div>
    </main>
  );
};

export default React.memo(CharacterDetails);
