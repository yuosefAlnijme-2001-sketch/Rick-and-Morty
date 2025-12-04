import React from "react";
import CharacterCard from "./CharacterCard";
import { Row } from "react-bootstrap";
import Loading from "../utlity/Loading";
const CaracterList = ({ loading, character }) => {
  const characterList = character?.data;
  const noData =
    !loading && (!characterList || characterList?.results?.length === 0);
  console.log();

  return (
    <section className="py-5">
      {loading && characterList?.results?.length === 0 ? (
        <h2 className="text-center !text-[#a7a7a7]">
          <Loading />
        </h2>
      ) : noData ? (
        <h2 className="text-center !text-[#a7a7a7]">لا توجد بيانات</h2>
      ) : (
        <Row>
          {characterList?.results?.slice(0, 10)?.map((item) => (
            <CharacterCard key={item.id} item={item} />
          ))}
        </Row>
      )}
    </section>
  );
};

export default React.memo(CaracterList);
