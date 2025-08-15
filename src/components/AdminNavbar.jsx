import React from "react";
import {useLocation, useNavigate} from "react-router-dom";

const AdminNavbar = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const isActive = (path) => location.pathname === path;
    const showBack = location.pathname !== "/admin";

    const goBack = () => navigate(-1);

    const handleLogout = () => {
        localStorage.clear();
        navigate("/login");
        setTimeout(() => window.location.reload(), 0);
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
      <span
          className="navbar-brand"
          style={{cursor: "pointer"}}
          onClick={() => navigate("/admin")}
      >
        Small Business Booking System
      </span>

            <div className="collapse navbar-collapse show">
                <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                    <li className="nav-item">
                        <button
                            className={`btn nav-link ${isActive("/admin") ? "active" : ""}`}
                            onClick={() => navigate("/admin")}
                        >
                            Головна сторінка
                        </button>
                    </li>
                    <li className="nav-item">
                        <button
                            className={`btn nav-link ${isActive("/admin/businesses") ? "active" : ""}`}
                            onClick={() => navigate("/admin/businesses")}
                        >
                            Мій бізнес
                        </button>
                    </li>
                    <li className="nav-item">
                        <button
                            className={`btn nav-link ${isActive("/admin/bookings") ? "active" : ""}`}
                            onClick={() => navigate("/admin/bookings")}
                        >
                            Бронювання
                        </button>
                    </li>
                    <li className="nav-item">
                        <button
                            className={`btn nav-link ${isActive("/admin/notifications") ? "active" : ""}`}
                            onClick={() => navigate("/admin/notifications")}
                        >
                            Повідомлення
                        </button>
                    </li>
                    <li className="nav-item">
                        <button
                            className={`btn nav-link ${isActive("/admin/users") ? "active" : ""}`}
                            onClick={() => navigate("/admin/users")}
                        >
                            Користувачі
                        </button>
                    </li>
                </ul>

                <div className="d-flex">
                    {showBack && (
                        <button
                            className="btn btn-outline-light me-2"
                            onClick={goBack}
                            title="Повернутися назад"
                            style={{transition: "background-color .2s, color .2s"}}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = "#fff";
                                e.currentTarget.style.color = "#000";
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = "";
                                e.currentTarget.style.color = "";
                            }}
                        >
                            ⬅ Назад
                        </button>
                    )}
                    <button className="btn btn-outline-light" onClick={handleLogout}>
                        Вийти
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default AdminNavbar;