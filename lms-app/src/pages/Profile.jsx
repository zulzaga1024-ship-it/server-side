import { useAuth } from "../hooks/useAuth";

export default function Profile() {
  const { user } = useAuth();

  return (
    <section className="card">
      <h1>Профайл</h1>
      <p>Нэр: {user.name}</p>
      <p>Имэйл: {user.email}</p>
      <p>Роль: {user.role}</p>
    </section>
  );
}