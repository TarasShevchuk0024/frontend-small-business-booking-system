import React, {useEffect, useMemo, useState} from "react";
import {useNavigate} from "react-router-dom";
import api from "../utils/api";

function getCurrentUserIdFromToken() {
    const TOKEN_KEYS = ["token", "accessToken", "jwt"];
    let token = null;
    for (const k of TOKEN_KEYS) {
        token = localStorage.getItem(k) || sessionStorage.getItem(k);
        if (token) break;
    }
    if (!token) return null;
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    try {
        const payloadJson = JSON.parse(atob(parts[1]));
        return payloadJson.userId || payloadJson.id || payloadJson.uid || payloadJson.sub || null;
    } catch {
        return null;
    }
}

function normalizeUser(u) {
    return {
        id: u.id,
        firstName: u.firstName ?? u.first_name ?? "",
        lastName: u.lastName ?? u.last_name ?? "",
        email: u.email ?? "",
        phoneNumber: u.phoneNumber ?? u.phone_number ?? "",
        type: u.type ?? "ROLE_USER",
        status: u.status ?? "ACTIVE",
    };
}

const UserProfile = () => {
    const navigate = useNavigate();
    const currentUserId = useMemo(() => getCurrentUserIdFromToken(), []);
    const [loading, setLoading] = useState(true);
    const [busy, setBusy] = useState(false);
    const [form, setForm] = useState({
        id: "",
        firstName: "",
        lastName: "",
        email: "",
        phoneNumber: "",
        type: "ROLE_USER",
        status: "ACTIVE",
    });

    const load = async () => {
        if (!currentUserId) {
            alert("Не вдалося визначити користувача. Увійдіть знову.");
            navigate("/login");
            return;
        }
        setLoading(true);
        try {
            const res = await api.get(`/users/${currentUserId}`);
            const data = normalizeUser(res.data || {});
            setForm(data);
        } catch (e) {
            console.error("Помилка завантаження профілю", e);
            alert("Не вдалося завантажити профіль");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        load(); /* eslint-disable-next-line */
    }, []);

    const onChange = (e) => {
        const {name, value} = e.target;
        setForm((f) => ({...f, [name]: value}));
    };

    const save = async () => {
        setBusy(true);
        try {
            await api.put("/users", {
                id: form.id,
                first_name: form.firstName,
                last_name: form.lastName,
                email: form.email,
                phone_number: form.phoneNumber,
                type: form.type,
                status: form.status,
            });
            alert("Профіль оновлено");
        } catch (e) {
            const code = e?.response?.status;
            const msg = e?.response?.data?.message || e?.response?.data?.error;
            alert(`Не вдалося зберегти${code ? ` (${code})` : ""}${msg ? `: ${msg}` : ""}`);
            console.error(e);
        } finally {
            setBusy(false);
        }
    };

    if (loading) return <div className="container mt-4">Завантаження...</div>;

    return (
        <div className="container mt-4" style={{maxWidth: 720}}>
            <h2 className="mb-4 text-center">Мій профіль</h2>

            <div className="card p-3 mb-4">
                <div className="row g-3">
                    <div className="col-md-6">
                        <label className="form-label">Імʼя</label>
                        <input className="form-control" name="firstName" value={form.firstName} onChange={onChange}/>
                    </div>
                    <div className="col-md-6">
                        <label className="form-label">Прізвище</label>
                        <input className="form-control" name="lastName" value={form.lastName} onChange={onChange}/>
                    </div>
                    <div className="col-md-6">
                        <label className="form-label">Email</label>
                        <input className="form-control" type="email" name="email" value={form.email}
                               onChange={onChange}/>
                    </div>
                    <div className="col-md-6">
                        <label className="form-label">Телефон</label>
                        <input className="form-control" name="phoneNumber" value={form.phoneNumber}
                               onChange={onChange}/>
                    </div>
                    <div className="col-md-6">
                        <label className="form-label">Роль</label>
                        <input className="form-control" value={form.type} disabled/>
                    </div>
                    <div className="col-md-6">
                        <label className="form-label">Статус</label>
                        <input className="form-control" value={form.status} disabled/>
                    </div>
                </div>
                <div className="mt-3 d-flex gap-2">
                    <button className="btn btn-primary" onClick={save} disabled={busy}>Зберегти</button>
                    <button className="btn btn-outline-secondary" onClick={load} disabled={busy}>Скасувати зміни
                    </button>
                </div>
            </div>

            <div className="card p-3">
                <h5 className="mb-2">Безпека</h5>
                <p className="text-muted mb-3">Змініть свій пароль для кращого захисту облікового запису.</p>
                <button
                    className="btn btn-outline-primary"
                    onClick={() => navigate("/user/account/password")}
                >
                    Змінити пароль
                </button>
            </div>
        </div>
    );
};

export default UserProfile;