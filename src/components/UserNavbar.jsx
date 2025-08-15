import React from "react";
import {useNavigate, useLocation} from "react-router-dom";

const UserNavbar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const role = localStorage.getItem("role");

    if (role !== "ROLE_USER") return null;

    const isActive = (path) =>
        path === "/user/businesses"
            ? location.pathname.startsWith("/user/businesses")
            : location.pathname === path;

    const onLogout = () => {
        localStorage.clear();
        window.dispatchEvent(new Event("role-change")); // 🔔
        navigate("/login");
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
            <div className="container-fluid">
        <span
            className="navbar-brand"
            style={{cursor: "pointer", transition: "color 0.3s"}}
            onClick={() => navigate("/user/businesses")}
        >
          Small Business Booking System
        </span>

                <div className="collapse navbar-collapse show">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <button
                                className={`btn nav-link ${isActive("/user/businesses") ? "active" : ""}`}
                                style={{transition: "background-color 0.3s, color 0.3s"}}
                                onClick={() => navigate("/user/businesses")}
                            >
                                Бізнеси
                            </button>
                        </li>
                        <li className="nav-item">
                            <button
                                className={`btn nav-link ${isActive("/user/bookings") ? "active" : ""}`}
                                style={{transition: "background-color 0.3s, color 0.3s"}}
                                onClick={() => navigate("/user/bookings")}
                            >
                                Мої бронювання
                            </button>
                        </li>
                    </ul>
                </div>

                <button
                    className="btn btn-outline-light"
                    style={{transition: "background-color 0.3s, color 0.3s"}}
                    onClick={onLogout}
                    onMouseEnter={(e) => {
                        e.target.style.backgroundColor = "white";
                        e.target.style.color = "black";
                    }}
                    onMouseLeave={(e) => {
                        e.target.style.backgroundColor = "";
                        e.target.style.color = "";
                    }}
                >
                    Вийти
                </button>
            </div>
        </nav>
    );
};

export default UserNavbar;