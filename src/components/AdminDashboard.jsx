import React from "react";
import {useNavigate} from "react-router-dom";

const AdminDashboard = () => {
    const navigate = useNavigate();

    return (
        <div className="container mt-5">
            <h2 className="mb-4 fw-bold text-center">Панель адміністратора</h2>

            <div className="row g-4">
                <div className="col-md-6 col-lg-3">
                    <div
                        className="card shadow-sm h-100 text-center p-4 border-primary"
                        style={{cursor: "pointer"}}
                        onClick={() => navigate("/admin/businesses")}
                    >
                        <h5 className="fw-bold mb-3">Мій бізнес</h5>
                        <p className="text-muted">Перегляд та редагування бізнесів, додавання послуг</p>
                    </div>
                </div>

                <div className="col-md-6 col-lg-3">
                    <div
                        className="card shadow-sm h-100 text-center p-4 border-success"
                        style={{cursor: "pointer"}}
                        onClick={() => navigate("/admin/businesses/new")}
                    >
                        <h5 className="fw-bold mb-3 text-success">Створити бізнес</h5>
                        <p className="text-muted">Заповніть форму, щоб додати новий бізнес</p>
                    </div>
                </div>

                <div className="col-md-6 col-lg-3">
                    <div
                        className="card shadow-sm h-100 text-center p-4 border-warning"
                        style={{cursor: "pointer"}}
                        onClick={() => navigate("/admin/bookings")}
                    >
                        <h5 className="fw-bold mb-3 text-warning">Бронювання</h5>
                        <p className="text-muted">Перегляд та зміна статусів бронювань</p>
                    </div>
                </div>

                <div className="col-md-6 col-lg-3">
                    <div
                        className="card shadow-sm h-100 text-center p-4 border-info"
                        style={{cursor: "pointer"}}
                        onClick={() => navigate("/admin/notifications")}
                    >
                        <h5 className="fw-bold mb-3 text-info">Повідомлення</h5>
                        <p className="text-muted">Надсилання та перегляд email-сповіщень</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;