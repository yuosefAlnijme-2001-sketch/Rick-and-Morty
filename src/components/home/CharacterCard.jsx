import React from "react";
import { Col } from "react-bootstrap";
import { Link } from "react-router-dom";
const CharacterCard = ({ item }) => {
  const { image, name, status, id } = item;
  return (
    <Col lg="3" md="6" key={id}>
      <div className="m-2 border-2 border-[#a7a7a7] !overflow-hidden rounded-[10px]">
        <div className="img ">
          <img className="w-full object-cover " src={image} alt="" />
        </div>
        <div className="text !pl-3 py-2 bg-[#252539]">
          <Link to={`/character/${id}`}>
            <h4 className="!text-[#fff] !text-[14px] !font-[700]">{name}</h4>
          </Link>
          <div className="">
            {status === "Alive" ? (
              <div className="flex items-center gap-2 ">
                <p className="w-[7px] h-[7px] rounded-full !bg-[#3dff3d] !p-0 !m-0"></p>
                <span className="!text-[#fff]">{status}</span>
              </div>
            ) : status === "unknown" ? (
              <div className="flex items-center gap-2 ">
                <p className="w-[7px] h-[7px] rounded-full !bg-[#bdbdbd] !p-0 !m-0"></p>
                <span className="!text-[#fff]">{status}</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 ">
                <p className="w-[7px] h-[7px] rounded-full !bg-[#ff3d3d] !p-0 !m-0"></p>
                <span className="!text-[#fff]">{status}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Col>
  );
};

export default React.memo(CharacterCard);
