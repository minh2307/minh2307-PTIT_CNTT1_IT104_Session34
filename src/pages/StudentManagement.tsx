import type { Student } from "../utils/types";
import StudentForm from "../components/StudentForm";
import StudentList from "../components/StudentList";
import Toolbar from "../components/Toolbar";
import React, { useState } from "react";
import { useAppDispatch, useAppSelector } from "../redux/hooks/index.hook";

const StudentManagement = () => {
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  // const [students, setStudents] = useState<Student[]>([
  //   { id: "SV001", name: "Nguyễn Văn A", age: 20, gender: "Nam" },
  //   { id: "SV002", name: "Nguyễn Văn B", age: 21, gender: "Nữ" },
  //   { id: "SV003", name: "Nguyễn Văn C", age: 19, gender: "Nam" },
  // ]);

  const { students } = useAppSelector((store) => store);

  const dispatch = useAppDispatch();

  console.log(students);

  const handleAddStudent = (student: Student) => {
    // setStudents([...students, student]);

    dispatch({ type: "ADD", payload: student });
  };

  const handleSearch = (keyword: string) => {
    // setStudents((prev) =>
    //   prev.filter((s) => s.name.toLowerCase().includes(keyword.toLowerCase()))
    // );
    dispatch({ type: "FIND", payload: { name: keyword } });
    return;
  };

  const handleDelete = (id: string) => {
    dispatch({ type: "DELETE", payload: { id: id } });
  };

  const handleEdit = (student: Student) => {
    console.log(1);

    setEditingStudent(student);

    return;
  };

  const handleEditSubmit = (student: Student) => {
    dispatch({ type: "EDIT", payload: student });
    return;
  };

  return (
    <div className="flex gap-6 p-6">
      <div className="flex-1">
        <Toolbar onSearch={handleSearch} />
        <StudentList
          onDelete={handleDelete}
          students={students}
          handleEdit={handleEdit}
        />
      </div>
      <StudentForm
        onSubmit={handleAddStudent}
        editStudent={editingStudent}
        onEditSubmit={handleEditSubmit}
      />
    </div>
  );
};

export default StudentManagement;
