import { useState } from "react";
import CourseFilter from "./CourseFilter";
import CourseForm from "./CourseForm";
import CourseList from "./CourseList";

function MainPage() {
  const [courses, setCourses] = useState([]);
  const [tit, setTit] = useState("");
  const [cat, setCat] = useState("");

  function addCourse(course) {
    setCourses([...courses, course]);
  }

  function deleteCourse(id) {
    setCourses(courses.filter(c => c.id !== id));
  }

  const filteredCourses = courses.filter(c =>
    c.titre.toLowerCase().includes(tit.toLowerCase()) &&
    (cat === "" || c.cat === cat)
  );

  return (
    <div>
      <h1>Online Course Manager</h1>

      <CourseFilter
        tit={tit}
        setTit={setTit}
        cat={cat}
        setCat={setCat}
      />

      <CourseForm addCourse={addCourse} />

      <CourseList
        courses={filteredCourses}
        onDelete={deleteCourse}
      />
    </div>
  );
}

export default MainPage;
