import { useCallback, useState } from "react";

export default function CourseForm({ onSubmit, editingCourse, onCancel }) {
  const [form, setForm] = useState({
    title: editingCourse?.title || "",
    description: editingCourse?.description || "",
    category: editingCourse?.category || "Frontend",
    teacherId: editingCourse?.teacherId || "1"
  });

  const handleChange = useCallback((e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit(form);

    if (!editingCourse) {
      setForm({
        title: "",
        description: "",
        category: "Frontend",
        teacherId: "1"
      });
    }
  }

  return (
    <form className="course-form" onSubmit={handleSubmit}>
      <input
        name="title"
        placeholder="Хичээлийн нэр"
        value={form.title}
        onChange={handleChange}
      />

      <input
        name="description"
        placeholder="Тайлбар"
        value={form.description}
        onChange={handleChange}
      />

      <select name="category" value={form.category} onChange={handleChange}>
        <option value="Frontend">Frontend</option>
        <option value="Backend">Backend</option>
        <option value="Programming">Programming</option>
        <option value="Design">Design</option>
      </select>

      <button type="submit">{editingCourse ? "Засах" : "Нэмэх"}</button>

      {editingCourse && (
        <button type="button" onClick={onCancel}>
          Болих
        </button>
      )}
    </form>
  );
}