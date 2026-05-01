import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import CourseForm from "../components/CourseForm";
import { useAuth } from "../hooks/useAuth";
import { useCourses } from "../hooks/useCourses";

export default function Courses() {
  const { user } = useAuth();

  const {
    courses,
    loading,
    error,
    loadCourses,
    addCourse,
    updateCourse,
    deleteCourse
  } = useCourses();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [editingCourse, setEditingCourse] = useState(null);

  useEffect(() => {
    loadCourses();
  }, [loadCourses]);

  const categories = useMemo(() => {
    return ["All", ...new Set(courses.map((course) => course.category))];
  }, [courses]);

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchesSearch = course.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || course.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [courses, search, category]);

  async function handleAddCourse(course) {
    await addCourse({
      ...course,
      teacherId: user.id
    });
  }

  async function handleUpdateCourse(course) {
    await updateCourse(editingCourse.id, {
      ...editingCourse,
      ...course
    });

    setEditingCourse(null);
  }

  async function handleDeleteCourse(id) {
    const ok = confirm("Устгах уу?");
    if (ok) {
      await deleteCourse(id);
    }
  }

  if (loading) return <p>Ачааллаж байна...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <section>
      <h1>Хичээлийн жагсаалт</h1>

      <div className="toolbar">
        <input
          placeholder="Хичээл хайх..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {user.role === "TEACHER" && (
        <CourseForm
          onSubmit={editingCourse ? handleUpdateCourse : handleAddCourse}
          editingCourse={editingCourse}
          onCancel={() => setEditingCourse(null)}
        />
      )}

      <div className="course-list">
        {filteredCourses.map((course) => (
          <div className="card" key={course.id}>
            <span>{course.category}</span>

            <div className="actions">
              <Link to={`/courses/${course.id}`}>Дэлгэрэнгүй</Link>
              <Link to={`/courses/${course.id}/assignments`}>Даалгавар</Link>

              {user.role === "TEACHER" && (
                <>
                  <button onClick={() => setEditingCourse(course)}>
                    Засах
                  </button>
                  <button onClick={() => handleDeleteCourse(course.id)}>
                    Устгах
                  </button>
                </>
              )}

              {user.role === "STUDENT" && (
                <button>Бүртгүүлэх</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}