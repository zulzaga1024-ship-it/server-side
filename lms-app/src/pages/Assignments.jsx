import { useParams } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useFetch } from "../hooks/useFetch";
import { apiPost } from "../api/api";
import { useState } from "react";

export default function Assignments() {
  const { id } = useParams();
  const { user } = useAuth();
  const { data: assignments, loading, error } = useFetch(
    `/assignments?courseId=${id}`
  );

  const [message, setMessage] = useState("");

  async function handleSubmitAssignment(assignmentId) {
    const submission = {
      id: crypto.randomUUID(),
      assignmentId,
      studentId: user.id,
      content: "Даалгавар илгээсэн",
      submittedAt: new Date().toISOString()
    };

    await apiPost("/submissions", submission);
    setMessage("Даалгавар амжилттай илгээгдлээ");
  }

  if (loading) return <p>Ачааллаж байна...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <section>
      <h1>Даалгаврууд</h1>

      {message && <p className="success">{message}</p>}

      <div className="course-list">
        {assignments.map((assignment) => (
          <div className="card" key={assignment.id}>
            <h3>{assignment.title}</h3>
            <p>{assignment.description}</p>
            <p>Төлөв: {assignment.status}</p>

            {user.role === "STUDENT" && (
              <button onClick={() => handleSubmitAssignment(assignment.id)}>
                Даалгавар илгээх
              </button>
            )}

            {user.role === "TEACHER" && (
              <button>Даалгавар засах</button>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}