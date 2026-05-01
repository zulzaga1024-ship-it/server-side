import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <section>
      <h1>Dashboard</h1>
      <p>Сайн байна уу, {user.name}</p>
      <p>Таны роль: {user.role}</p>

      <div className="grid">
        {user.role === "TEACHER" && (
          <>
            <Link className="card dashboard-card" to="/courses">
              <h3>Хичээл удирдах</h3>
              <p>Хичээл нэмэх, засах, устгах</p>
            </Link>

            <Link className="card dashboard-card" to="/courses/1/assignments">
              <h3>Даалгавар удирдах</h3>
              <p>Даалгавар нэмэх, харах</p>
            </Link>

            <Link className="card dashboard-card" to="/grades">
              <h3>Дүн оруулах</h3>
              <p>Сурагчийн дүн бүртгэх</p>
            </Link>
          </>
        )}

        {user.role === "STUDENT" && (
          <>
            <Link className="card dashboard-card" to="/courses">
              <h3>Хичээл харах</h3>
              <p>Нийт хичээлийн жагсаалт</p>
            </Link>

            <Link className="card dashboard-card" to="/courses/1/assignments">
              <h3>Даалгавар илгээх</h3>
              <p>Өөрийн даалгаврыг харах</p>
            </Link>

            <Link className="card dashboard-card" to="/grades">
              <h3>Дүн харах</h3>
              <p>Өөрийн дүнгийн мэдээлэл</p>
            </Link>
          </>
        )}

        {user.role === "ADMIN" && (
          <>
            <Link className="card dashboard-card" to="/admin/users">
              <h3>Хэрэглэгч удирдах</h3>
              <p>Role өөрчлөх, идэвхгүй болгох</p>
            </Link>

            <Link className="card dashboard-card" to="/courses">
              <h3>Бүх хичээл харах</h3>
              <p>Хичээлийн мэдээлэл харах</p>
            </Link>

            <Link className="card dashboard-card" to="/grades">
              <h3>Бүх дүн харах</h3>
              <p>Системийн дүнгийн мэдээлэл</p>
            </Link>
          </>
        )}
      </div>
    </section>
  );
}