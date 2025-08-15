import React, {useEffect, useState} from "react";
import {useNavigate} from "react-router-dom"; // ⬅︎ додали
import api from "../utils/api";

function getUserIdFromToken() {
    try {
        const token = localStorage.getItem("token");
        if (!token) return null;
        const payload = JSON.parse(atob(token.split(".")[1]));
        return payload.user_id || payload.userId || payload.id || payload.sub || null;
    } catch {
        return null;
    }
}

const UserBookingList = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate(); // ⬅︎ додали

    const load = async () => {
        setLoading(true);
        try {
            const res = await api.get("/bookings");
            const data = Array.isArray(res.data) ? res.data : [];
            const myId = String(getUserIdFromToken() ?? "");
            setBookings(data.filter((b) => String(b.user_id) === myId));
        } catch {
            setBookings([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        load();
    }, []);

    if (loading) return <div className="container mt-4">Завантаження...</div>;

    return (
        <div className="container mt-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h2 className="mb-0">Мої бронювання</h2>
                <button className="btn btn-outline-secondary" onClick={() => navigate("/user/businesses")}>
                    ⬅ Назад
                </button>
            </div>

            {bookings.length === 0 ? (
                <p className="text-muted">Поки немає бронювань.</p>
            ) : (
                <div className="table-responsive">
                    <table className="table table-bordered table-hover align-middle">
                        <thead className="table-light">
                        <tr>
                            <th>Послуга</th>
                            <th>Дата</th>
                            <th>Статус</th>
                        </tr>
                        </thead>
                        <tbody>
                        {bookings.map((b) => (
                            <tr key={b.id}>
                                <td>{b.service_name || "—"}</td>
                                <td>{b.date_time ? new Date(b.date_time).toLocaleString() : "—"}</td>
                                <td>
                    <span
                        className={
                            b.status === "CONFIRMED"
                                ? "badge bg-success"
                                : b.status === "CANCELLED"
                                    ? "badge bg-danger"
                                    : "badge bg-warning text-dark"
                        }
                    >
                      {b.status}
                    </span>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default UserBookingList;