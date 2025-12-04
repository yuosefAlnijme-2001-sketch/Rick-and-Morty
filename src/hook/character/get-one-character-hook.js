import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getOneCharacterAction } from "../../redux/action/characterAction";

const GetOneCharacterHook = (id) => {
  const dispatch = useDispatch();
  const res = useSelector((state) => state.Character.getOneCharacter);
  const [loading, setLoading] = useState(false);
  const getData = async () => {
    setLoading(true);
    await dispatch(getOneCharacterAction(id));
    setLoading(false);
  };

  useEffect(() => {
    getData();
  }, []);
  const character = res?.data;
  return [character, loading];
};

export default GetOneCharacterHook;
