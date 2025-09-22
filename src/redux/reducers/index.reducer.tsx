import { combineReducers } from "@reduxjs/toolkit";
import listStudents from "./listStudents.reducer";

const reducer = combineReducers({
  students: listStudents,
});

export default reducer;
