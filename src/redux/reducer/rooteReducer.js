import { combineReducers } from "redux";
import characterReducer from "./charaterReducer";
export default combineReducers({
  Character: characterReducer,
});
