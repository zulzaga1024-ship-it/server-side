import { useParams } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";

export default function CourseDetail() {
  const { id } = useParams();
  const { data, loading, error } = useFetch(`/courses/${id}`);

  if (loading) return <p>Ачааллаж байна...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <section className="card">
      <h1>{data.title}</h1>
      <p>{data.description}</p>
      <p>Ангилал: {data.category}</p>
    </section>
  );
}