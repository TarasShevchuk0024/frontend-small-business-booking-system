import React, {useEffect, useState} from "react";
import api from "../utils/api";

const Notifications = () => {
    const [bookings, setBookings] = useState([]);
    const [selectedBookingId, setSelectedBookingId] = useState("");
    const [selectedUserId, setSelectedUserId] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(true);
    const [sending, setSending] = useState(false);

    useEffect(() => {
        const load = async () => {
            setLoading(true);
            try {
                const res = await api.get("/bookings");           // 200 -> масив, 204 -> пусто
                const list = Array.isArray(res.data) ? res.data : [];
                setBookings(list);
                if (list.length > 0) {
                    setSelectedBookingId(list[0].id);
                    setSelectedUserId(String(list[0].user_id ?? ""));
                }
            } catch {
                setBookings([]);
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []);

    const handleBookingChange = (id) => {
        setSelectedBookingId(id);
        const b = bookings.find((x) => x.id === id);
        setSelectedUserId(String(b?.user_id ?? ""));
    };

    const submit = async (e) => {
        e.preventDefault();
        if (!selectedBookingId || !selectedUserId || !message.trim()) {
            alert("Оберіть бронювання та введіть повідомлення.");
            return;
        }
        setSending(true);
        try {
            await api.post(
                "/notifications",
                {message, sent_at: null, type: "EMAIL"},
                {params: {userId: selectedUserId, bookingId: selectedBookingId}}
            );
            alert("Повідомлення надіслано ✅");
            setMessage("");
        } catch (err) {
            const msg = err?.response?.data || err?.message || "Не вдалося надіслати сповіщення";
            alert(msg);
        } finally {
            setSending(false);
        }
    };

    if (loading) return <div className="container mt-4">Завантаження...</div>;

    return (
        <div className="container mt-4" style={{maxWidth: 800}}>
            <h3 className="mb-4 text-center">Керування сповіщеннями</h3>

            {bookings.length === 0 ? (
                <p className="text-muted">Поки немає бронювань для розсилки.</p>
            ) : (
                <form onSubmit={submit} className="card p-4 shadow-sm">
                    <div className="mb-3">
                        <label className="form-label">Бронювання</label>
                        <select
                            className="form-select"
                            value={selectedBookingId}
                            onChange={(e) => handleBookingChange(e.target.value)}
                            required
                        >
                            {bookings.map((b) => (
                                <option key={b.id} value={b.id}>
                                    {b.service_name} — {b.first_name} {b.last_name} —{" "}
                                    {b.date_time ? new Date(b.date_time).toLocaleString() : "без дати"}
                                </option>
                            ))}
                        </select>
                        <div className="form-text">
                            Лист піде користувачу, який зробив обране бронювання.
                        </div>
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Повідомлення (email)</label>
                        <textarea
                            className="form-control"
                            rows="4"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Текст листа..."
                            required
                        />
                    </div>

                    <button type="submit" className="btn btn-primary" disabled={sending}>
                        {sending ? "Надсилаю..." : "Надіслати"}
                    </button>
                </form>
            )}
        </div>
    );
};

export default Notifications;