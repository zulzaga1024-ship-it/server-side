import { useMemo, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { useFetch } from "../hooks/useFetch";

export default function Grades() {
  const { user } = useAuth();
  const { data: grades, loading, error } = useFetch("/grades");
  const [search, setSearch] = useState("");

  const visibleGrades = useMemo(() => {
    let result = grades;

    if (user.role === "STUDENT") {
      result = grades.filter((grade) => grade.studentId === user.id);
    }

    if (search.trim()) {
      result = result.filter((grade) =>
        grade.courseId.toLowerCase().includes(search.toLowerCase())
      );
    }

    return result;
  }, [grades, user, search]);

  if (loading) return <p>Ачааллаж байна...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <section>
      <h1>Дүнгийн хуудас</h1>

      <input
        placeholder="Course ID хайх..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="course-list">
        {visibleGrades.map((grade) => (
          <div className="card" key={grade.id}>
            <p>Student ID: {grade.studentId}</p>
            <p>Course ID: {grade.courseId}</p>
            <h3>Оноо: {grade.score}</h3>
            <p>{grade.feedback}</p>

            {user.role === "TEACHER" && <button>Дүн засах</button>}
          </div>
        ))}
      </div>
    </section>
  );
}