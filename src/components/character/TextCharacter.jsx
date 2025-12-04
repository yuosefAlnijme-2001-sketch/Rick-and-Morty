import React from "react";
import { IoMdArrowForward } from "react-icons/io";

const CharacterText = ({
  name,
  status,
  species,
  gender,
  origin,
  location,
  episodes,
}) => {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-4">
          <p className="text-white text-4xl lg:text-5xl font-black leading-tight tracking-tighter">
            {name}
          </p>
          {status === "Alive" ? (
            <div className="h-7 flex items-center gap-x-2 rounded-full bg-green-500/20 px-3">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <p className="text-green-300 text-sm font-medium !p-0 !m-0">
                {status}
              </p>
            </div>
          ) : status === "Dead" ? (
            <div className="h-7 flex items-center gap-x-2 rounded-full bg-red-500/20 px-3">
              <div className="w-2 h-2 rounded-full bg-red-500"></div>
              <p className="text-red-300 text-sm font-medium !p-0 !m-0">
                {status}
              </p>
            </div>
          ) : (
            <div className="h-7 flex items-center gap-x-2 rounded-full bg-gray-500/20 px-3">
              <div className="w-2 h-2 rounded-full bg-gray-500"></div>
              <p className="text-gray-300 text-sm font-medium !p-0 !m-0">
                {status}
              </p>
            </div>
          )}
        </div>

        <p className="text-gray-400 text-lg">Species: {species}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 border-t border-white/10 pt-6">
        <div className="flex justify-between py-4 border-b border-white/10 sm:border-none">
          <p className="text-gray-400">Gender:</p>
          <p className="text-gray-200 font-semibold">{gender}</p>
        </div>

        <div className="flex justify-between py-4 border-b border-white/10 sm:border-none">
          <p className="text-gray-400">Origin:</p>
          <p className="text-gray-200 font-semibold">{origin}</p>
        </div>

        <div className="flex justify-between py-4 border-b border-white/10 sm:border-none">
          <p className="text-gray-400">Last Location:</p>
          <p className="text-gray-200 font-semibold">{location}</p>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <h2 className="!text-xl !font-bold !text-gray-200">
          Episode Appearances
        </h2>

        <div className="h-80 overflow-y-auto !pr-2">
          <ul className="!space-y-2">
            {episodes?.map((ep, i) => {
              const episodeNumber = ep.split("/").pop();
              return (
                <li
                  key={i}
                  className="flex items-center justify-between !p-3 !rounded-lg !bg-white/5 hover:!bg-white/10 transition-colors"
                >
                  <div className="flex flex-col">
                    <p className="font-semibold text-white">
                      Episode {episodeNumber}
                    </p>
                    <p className="text-sm text-gray-400">
                      S0{1}E{episodeNumber}
                    </p>
                  </div>

                  <span className="material-symbols-outlined text-gray-400">
                    <IoMdArrowForward />
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default React.memo(CharacterText);
