import React, {useEffect, useState} from "react";
import api from "../utils/api";

const BookingList = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    const load = async () => {
        setLoading(true);
        try {
            const res = await api.get("/bookings");
            setBookings(Array.isArray(res.data) ? res.data : []);
        } catch {
            setBookings([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        load();
    }, []);

    const updateStatus = async (id, status) => {
        try {
            await api.put(`/bookings/${id}`, {status});
            setBookings((prev) => prev.map((b) => (b.id === id ? {...b, status} : b)));
        } catch (e) {
            const code = e?.response?.status;
            const msg = e?.response?.data?.message || e?.response?.data?.error;
            console.error("Помилка при оновленні статусу", e);
            alert(`Не вдалося оновити статус${code ? ` (${code})` : ""}${msg ? `: ${msg}` : ""}`);
        }
    };

    const removeBooking = async (id) => {
        if (!window.confirm("Видалити це бронювання? Дію не можна скасувати.")) return;
        try {
            await api.delete(`/bookings/${id}`);
            setBookings((prev) => prev.filter((b) => b.id !== id));
        } catch (e) {
            const code = e?.response?.status;
            const msg = e?.response?.data?.message || e?.response?.data?.error;
            console.error("Помилка при видаленні бронювання", e);
            alert(`Не вдалося видалити${code ? ` (${code})` : ""}${msg ? `: ${msg}` : ""}`);
        }
    };

    if (loading) return <div className="container mt-4">Завантаження...</div>;

    return (
        <div className="container mt-4">
            <h2 className="text-center mb-4">Усі бронювання</h2>
            {bookings.length === 0 ? (
                <p className="text-center">Бронювань поки немає.</p>
            ) : (
                <div className="table-responsive">
                    <table className="table table-bordered table-hover align-middle">
                        <thead className="table-light">
                        <tr>
                            <th>Користувач</th>
                            <th>Послуга</th>
                            <th>Дата</th>
                            <th>Статус</th>
                            <th>Дія</th>
                        </tr>
                        </thead>
                        <tbody>
                        {bookings.map((b) => (
                            <tr key={b.id}>
                                <td>{b.first_name} {b.last_name}</td>
                                <td>{b.service_name}</td>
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
                                <td className="d-flex gap-2">
                                    <button
                                        className="btn btn-sm btn-success"
                                        onClick={() => updateStatus(b.id, "CONFIRMED")}
                                    >
                                        Підтвердити
                                    </button>
                                    <button
                                        className="btn btn-sm btn-danger"
                                        onClick={() => updateStatus(b.id, "CANCELLED")}
                                    >
                                        Відхилити
                                    </button>
                                    <button
                                        className="btn btn-sm btn-outline-secondary"
                                        onClick={() => removeBooking(b.id)}
                                    >
                                        Видалити
                                    </button>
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

export default BookingList;