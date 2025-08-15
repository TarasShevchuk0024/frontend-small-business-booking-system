import React from "react";
import {useLocation, useNavigate} from "react-router-dom";

const UserNavbar = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const isActive = (path) => location.pathname === path;
    const showBack = !["/user/businesses", "/user/bookings", "/login"].includes(location.pathname);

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
          onClick={() => navigate("/user/businesses")}
      >
        Small Business Booking System
      </span>

            <div className="collapse navbar-collapse show">
                <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                    <li className="nav-item">
                        <button
                            className={`btn nav-link ${isActive("/user/businesses") ? "active" : ""}`}
                            onClick={() => navigate("/user/businesses")}
                        >
                            Бізнеси
                        </button>
                    </li>
                    <li className="nav-item">
                        <button
                            className={`btn nav-link ${isActive("/user/bookings") ? "active" : ""}`}
                            onClick={() => navigate("/user/bookings")}
                        >
                            Мої бронювання
                        </button>
                    </li>
                    <li className="nav-item">
                        <button
                            className={`btn nav-link ${isActive("/user/account/profile") ? "active" : ""}`}
                            onClick={() => navigate("/user/account/profile")}
                        >
                            Мій профіль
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

export default UserNavbar;