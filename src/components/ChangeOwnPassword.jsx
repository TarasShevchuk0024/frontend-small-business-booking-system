import React, {useState} from "react";
import {useNavigate} from "react-router-dom";
import api from "../utils/api";

const ChangeOwnPassword = () => {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        oldPassword: "",
        newPassword: "",
        confirm: ""
    });
    const [busy, setBusy] = useState(false);

    const [show, setShow] = useState({
        old: false,
        nw: false,
        conf: false
    });

    const onChange = (e) => {
        const {name, value} = e.target;
        setForm((f) => ({...f, [name]: value}));
    };

    const validate = () => {
        if (!form.oldPassword || !form.newPassword || !form.confirm) {
            alert("Будь ласка, заповніть усі поля.");
            return false;
        }
        if (form.newPassword.length < 8) {
            alert("Новий пароль має містити щонайменше 8 символів.");
            return false;
        }
        if (form.newPassword !== form.confirm) {
            alert("Паролі не співпадають.");
            return false;
        }
        if (form.oldPassword === form.newPassword) {
            alert("Новий пароль має відрізнятися від поточного.");
            return false;
        }
        return true;
    };

    const submit = async (e) => {
        e.preventDefault();
        if (!validate()) return;
        setBusy(true);
        try {
            await api.put("/users/passwords", {
                old_password: form.oldPassword,
                new_password: form.newPassword
            });
            alert("Пароль змінено. Увійдіть знову.");
            localStorage.clear();
            navigate("/login");
            setTimeout(() => window.location.reload(), 0);
        } catch (e) {
            const code = e?.response?.status;
            const msg = e?.response?.data?.message || e?.response?.data?.error;
            if (code === 400 || code === 401) {
                alert("Невірний поточний пароль.");
            } else {
                alert(`Не вдалося змінити пароль${code ? ` (${code})` : ""}${msg ? `: ${msg}` : ""}`);
            }
            console.error(e);
        } finally {
            setBusy(false);
        }
    };

    return (
        <div className="container mt-4" style={{maxWidth: 520}}>
            <h2 className="mb-4 text-center">Зміна мого пароля</h2>
            <form onSubmit={submit}>
                <div className="mb-3">
                    <label className="form-label">Поточний пароль</label>
                    <div className="input-group">
                        <input
                            type={show.old ? "text" : "password"}
                            className="form-control"
                            name="oldPassword"
                            value={form.oldPassword}
                            onChange={onChange}
                            autoComplete="current-password"
                        />
                        <button
                            type="button"
                            className="btn btn-outline-secondary"
                            onClick={() => setShow(s => ({...s, old: !s.old}))}
                            aria-label={show.old ? "Приховати пароль" : "Показати пароль"}
                            title={show.old ? "Приховати пароль" : "Показати пароль"}
                        >
                            {show.old ? "🙈" : "👀"}
                        </button>
                    </div>
                </div>

                <div className="mb-3">
                    <label className="form-label">Новий пароль</label>
                    <div className="input-group">
                        <input
                            type={show.nw ? "text" : "password"}
                            className="form-control"
                            name="newPassword"
                            value={form.newPassword}
                            onChange={onChange}
                            autoComplete="new-password"
                            placeholder="Мінімум 8 символів"
                        />
                        <button
                            type="button"
                            className="btn btn-outline-secondary"
                            onClick={() => setShow(s => ({...s, nw: !s.nw}))}
                            aria-label={show.nw ? "Приховати пароль" : "Показати пароль"}
                            title={show.nw ? "Приховати пароль" : "Показати пароль"}
                        >
                            {show.nw ? "🙈" : "👀"}
                        </button>
                    </div>
                    <div className="form-text">
                        Рекомендовано комбінувати літери, цифри та спецсимволи.
                    </div>
                </div>

                <div className="mb-4">
                    <label className="form-label">Підтвердження нового пароля</label>
                    <div className="input-group">
                        <input
                            type={show.conf ? "text" : "password"}
                            className="form-control"
                            name="confirm"
                            value={form.confirm}
                            onChange={onChange}
                            autoComplete="new-password"
                        />
                        <button
                            type="button"
                            className="btn btn-outline-secondary"
                            onClick={() => setShow(s => ({...s, conf: !s.conf}))}
                            aria-label={show.conf ? "Приховати пароль" : "Показати пароль"}
                            title={show.conf ? "Приховати пароль" : "Показати пароль"}
                        >
                            {show.conf ? "🙈" : "👀"}
                        </button>
                    </div>
                </div>

                <div className="d-flex gap-2">
                    <button type="submit" className="btn btn-primary" disabled={busy}>
                        Змінити пароль
                    </button>
                    <button type="button" className="btn btn-outline-secondary" onClick={() => navigate(-1)}
                            disabled={busy}>
                        Скасувати
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ChangeOwnPassword;