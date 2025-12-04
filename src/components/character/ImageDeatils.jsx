import React from "react";

const CharacterImage = ({ image, alt }) => {
  return (
    <div className="w-full">
      <div className="w-full overflow-hidden aspect-[3/4] !rounded-xl flex">
        <div
          className="w-full bg-center !bg-no-repeat !bg-cover flex-1"
          style={{ backgroundImage: `url("${image}")` }}
          data-alt={alt}
        ></div>
      </div>
    </div>
  );
};

export default React.memo(CharacterImage);
