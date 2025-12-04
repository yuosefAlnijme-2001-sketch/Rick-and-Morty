import { GET_ALL_CARACTER, GET_ONE_CARACTER } from "../type";

const initialState = {
  getAllCharacter: [],
  getOneCharacter: [],
};

const characterReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_ALL_CARACTER:
      return {
        ...state,
        getAllCharacter: action.payload,
      };
    case GET_ONE_CARACTER:
      return {
        ...state,
        getOneCharacter: action.payload,
      };
    default:
      return state;
  }
};

export default characterReducer;
