import { GET_ALL_CARACTER, GET_ONE_CARACTER } from "../type";
import { useGetData } from "../../hooks/useGetData";

export const getAllCharacterAction = (url) => async (dispatch) => {
  try {
    const res = await useGetData(url || `/character`);
    dispatch({
      type: GET_ALL_CARACTER,
      payload: res,
    });
    return res;
  } catch (error) {
    dispatch({
      type: GET_ALL_CARACTER,
      payload: error,
    });
    return null;
  }
};

export const getOneCharacterAction = (id) => async (dispatch) => {
  try {
    const res = await useGetData(`/character/${id}`);
    dispatch({
      type: GET_ONE_CARACTER,
      payload: res,
    });
  } catch (error) {
    dispatch({
      type: GET_ONE_CARACTER,
      payload: error,
    });
  }
};
