import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllCharacterAction } from "../../redux/action/characterAction";

const GetAllCaracterHook = () => {
  const dispatch = useDispatch();
  const character = useSelector((state) => state.Character.getAllCharacter);
  const [loading, setLoading] = useState(false);
  const [nextPage, setNextPage] = useState(
    "https://rickandmortyapi.com/api/character"
  );

  const getData = async () => {
    if (!nextPage) return;

    setLoading(true);
    try {
      const res = await dispatch(getAllCharacterAction(nextPage));

      if (res?.data?.info?.next) {
        setNextPage(res.data.info.next);
      } else {
        setNextPage(null);
      }
    } catch (e) {
      console.log(e);
    }
    setLoading(false);
  };

  useEffect(() => {
    getData();
  }, []);

  return [character, loading, getData, nextPage];
};

export default GetAllCaracterHook;
