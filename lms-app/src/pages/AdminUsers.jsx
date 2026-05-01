import { useMemo, useState } from "react";
import { apiPatch, apiDelete } from "../api/api";
import { useFetch } from "../hooks/useFetch";

export default function AdminUsers() {
  const { data: users, setData: setUsers, loading, error } = useFetch("/users");

  const [roleFilter, setRoleFilter] = useState("All");

  const filteredUsers = useMemo(() => {
    if (roleFilter === "All") return users;
    return users.filter((user) => user.role === roleFilter);
  }, [users, roleFilter]);

  async function changeRole(user, newRole) {
    const updated = await apiPatch(`/users/${user.id}`, {
      role: newRole
    });

    setUsers((prev) =>
      prev.map((item) => (item.id === user.id ? updated : item))
    );
  }

  async function toggleActive(user) {
    const updated = await apiPatch(`/users/${user.id}`, {
      active: !user.active
    });

    setUsers((prev) =>
      prev.map((item) => (item.id === user.id ? updated : item))
    );
  }

  async function deleteUser(id) {
    const ok = confirm("Хэрэглэгч устгах уу?");
    if (!ok) return;

    await apiDelete(`/users/${id}`);
    setUsers((prev) => prev.filter((user) => user.id !== id));
  }

  if (loading) return <p>Ачааллаж байна...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <section>
      <h1>Хэрэглэгчийн удирдлага</h1>

      <select
        value={roleFilter}
        onChange={(e) => setRoleFilter(e.target.value)}
      >
        <option value="All">Бүгд</option>
        <option value="TEACHER">Багш</option>
        <option value="STUDENT">Сурагч</option>
        <option value="ADMIN">Админ</option>
      </select>

      <div className="course-list">
        {filteredUsers.map((user) => (
          <div className="card" key={user.id}>
            <h3>{user.name}</h3>
            <p>{user.email}</p>
            <p>Role: {user.role}</p>
            <p>Төлөв: {user.active ? "Идэвхтэй" : "Идэвхгүй"}</p>

            <select
              value={user.role}
              onChange={(e) => changeRole(user, e.target.value)}
            >
              <option value="TEACHER">TEACHER</option>
              <option value="STUDENT">STUDENT</option>
              <option value="ADMIN">ADMIN</option>
            </select>

            <button onClick={() => toggleActive(user)}>
              {user.active ? "Идэвхгүй болгох" : "Идэвхтэй болгох"}
            </button>

            <button onClick={() => deleteUser(user.id)}>Устгах</button>
          </div>
        ))}
      </div>
    </section>
  );
}