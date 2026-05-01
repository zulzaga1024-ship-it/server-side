import { useCallback, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Login() {
  const emailRef = useRef(null);
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [error, setError] = useState("");

  const handleChange = useCallback((e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  }, []);

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();

      try {
        setError("");
        await login(form.email, form.password);
        navigate("/dashboard");
      } catch (err) {
        setError(err.message);
        emailRef.current?.focus();
      }
    },
    [form, login, navigate]
  );

  return (
    <section className="auth-card">
      <h1>Нэвтрэх</h1>

      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit}>
        <input
          ref={emailRef}
          name="email"
          type="email"
          placeholder="Имэйл"
          value={form.email}
          onChange={handleChange}
        />

        <input
          name="password"
          type="password"
          placeholder="Нууц үг"
          value={form.password}
          onChange={handleChange}
        />

        <button type="submit">Нэвтрэх</button>
      </form>

      <div className="hint">
        <p>Teacher: teacher@test.com / 1234</p>
        <p>Student: student@test.com / 1234</p>
        <p>Admin: admin@test.com / 1234</p>
      </div>
    </section>
  );
}