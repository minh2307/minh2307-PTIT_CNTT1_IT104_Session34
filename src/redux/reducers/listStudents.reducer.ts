import { caES } from "@mui/material/locale";
import type { Student } from "../../utils/types";
import { useEffect } from "react";

interface ActionType {
  type: "ADD" | "DELETE" | "EDIT" | "FIND";
  payload?: Student;
}

const list: Student[] = [
  { id: "SV001", name: "Nguyễn Văn A", age: 20, gender: "Nam" },
  { id: "SV002", name: "Nguyễn Văn B", age: 21, gender: "Nữ" },
  { id: "SV003", name: "Nguyễn Văn C", age: 19, gender: "Nam" },
];

const listStudents = (state = list, action: ActionType) => {
  console.log(action.type);

  switch (action.type) {
    case "ADD":
      if (action.payload) {
        return [...state, action.payload];
      }
      return state;

    case "DELETE":
      if (
        window.confirm(`Bạn có chắc muốn xóa sinh viên ${action.payload?.id}?`)
      ) {
        return state.filter((student) => student.id !== action.payload?.id);
      }
      return state;
    case "EDIT":
      if (action.payload) {
        return state.map((student) =>
          student.id === action.payload?.id ? action.payload : student
        );
      }
      return state;
    case "FIND":
      if (action.payload?.name) {
        const findStudent = list.filter((s) =>
          s.name.toLowerCase().includes(action.payload?.name.toLowerCase())
        );
        return findStudent;
      }
      return list;

    default:
      return state;
  }
};

export default listStudents;
