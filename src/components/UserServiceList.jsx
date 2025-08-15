import React, {useEffect, useState} from "react";
import {useNavigate, useParams} from "react-router-dom";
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

const UserServiceList = () => {
    const {id: businessId} = useParams();
    const navigate = useNavigate();
    const [services, setServices] = useState([]);
    const [booking, setBooking] = useState({service_id: null, date_time: ""});

    useEffect(() => {
        const load = async () => {
            try {
                const res = await api.get(`/businesses/${businessId}/services`);
                setServices(res.data);
            } catch (e) {
                console.error("Помилка завантаження послуг", e);
            }
        };
        load();
    }, [businessId]);

    const openBooking = (serviceId) => {
        setBooking({service_id: serviceId, date_time: ""});
        const el = document.getElementById(`bk-${serviceId}`);
        if (el) el.scrollIntoView({behavior: "smooth", block: "center"});
    };

    const submitBooking = async (e) => {
        e.preventDefault();
        const userId = getUserIdFromToken();
        if (!userId) {
            alert("Помилка: не вдалося отримати user_id з токена.");
            return;
        }
        try {
            await api.post("/bookings", {
                user_id: String(userId),
                service_id: String(booking.service_id),
                date_time: new Date(booking.date_time).toISOString(), // Instant ISO
            });
            alert("Бронювання створено! Статус: PENDING");
            navigate("/user/bookings");
        } catch (e) {
            const status = e?.response?.status;
            if (status === 409) {
                alert("Цей час уже заброньований. Оберіть інший слот.");
            } else {
                alert("Не вдалося забронювати. Перевірте дату/час і спробуйте ще раз.");
            }
            console.error("Помилка створення бронювання", e);
        }
    };

    return (
        <div className="container mt-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h2>Послуги бізнесу</h2>
                <div className="d-flex gap-2">
                    <button className="btn btn-outline-secondary" onClick={() => navigate("/user/businesses")}>
                        ⬅ Назад
                    </button>
                    <button className="btn btn-outline-primary" onClick={() => navigate("/user/bookings")}>
                        Мої бронювання
                    </button>
                </div>
            </div>

            {services.length === 0 ? (
                <p className="text-muted">Послуг цього бізнесу поки немає.</p>
            ) : (
                <div className="row">
                    {services.map((s) => (
                        <div className="col-md-6 mb-4" key={s.id}>
                            <div className="card shadow-sm h-100">
                                <div className="card-body d-flex flex-column">
                                    <h5 className="card-title">{s.service_name}</h5>
                                    <p className="card-text">{s.description}</p>
                                    <p className="text-muted mb-1">⏱ {s.duration_minutes} хв</p>
                                    <p className="text-muted">💶 {s.price_eur} €</p>

                                    <button className="btn btn-success mt-auto" onClick={() => openBooking(s.id)}>
                                        Забронювати
                                    </button>

                                    {booking.service_id === s.id && (
                                        <form id={`bk-${s.id}`} className="mt-3" onSubmit={submitBooking}>
                                            <label className="form-label">Оберіть дату та час</label>
                                            <input
                                                type="datetime-local"
                                                className="form-control mb-2"
                                                value={booking.date_time}
                                                onChange={(e) => setBooking((prev) => ({
                                                    ...prev,
                                                    date_time: e.target.value
                                                }))}
                                                required
                                            />
                                            <div className="d-flex gap-2">
                                                <button type="submit" className="btn btn-primary">Підтвердити
                                                    бронювання
                                                </button>
                                                <button type="button" className="btn btn-secondary"
                                                        onClick={() => setBooking({service_id: null, date_time: ""})}>
                                                    Скасувати
                                                </button>
                                            </div>
                                        </form>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default UserServiceList;