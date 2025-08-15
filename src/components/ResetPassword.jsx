import React, {useEffect, useState} from "react";
import {useLocation, useNavigate} from "react-router-dom";
import api from "../utils/api";

function useQuery() {
    const {search} = useLocation();
    return new URLSearchParams(search);
}

const ResetPassword = () => {
    const navigate = useNavigate();
    const q = useQuery();
    const token = q.get("token");

    const [verifying, setVerifying] = useState(true);
    const [valid, setValid] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirm, setConfirm] = useState("");
    const [busy, setBusy] = useState(false);

    // 👁️ видимість полів
    const [show, setShow] = useState({pw: false, conf: false});

    useEffect(() => {
        const verify = async () => {
            if (!token) {
                setVerifying(false);
                setValid(false);
                return;
            }
            try {
                const res = await api.get(`/users/passwords/reset-verify`, {params: {token}});
                const data = res?.data || {};
                setEmail(data.email || "");
                setValid(true);
            } catch (e) {
                console.error("Reset token invalid", e);
                setValid(false);
            } finally {
                setVerifying(false);
            }
        };
        verify();
    }, [token]);

    const submit = async (e) => {
        e.preventDefault();
        if (!token) return alert("Бракує токена. Перейдіть за посиланням із електронної пошти.");
        if (password.length < 8) return alert("Пароль має містити щонайменше 8 символів.");
        if (password !== confirm) return alert("Паролі не співпадають.");

        setBusy(true);
        try {
            await api.post("/users/passwords/reset-complete", {token, password});
            alert("Пароль оновлено. Увійдіть з новим паролем.");
            navigate("/login");
        } catch (e) {
            const code = e?.response?.status;
            const msg = e?.response?.data?.message || e?.response?.data?.error;
            alert(`Не вдалося встановити новий пароль${code ? ` (${code})` : ""}${msg ? `: ${msg}` : ""}`);
            console.error(e);
        } finally {
            setBusy(false);
        }
    };

    if (verifying) {
        return <div className="container mt-4">Перевіряємо посилання...</div>;
    }

    if (!valid) {
        return (
            <div className="container mt-4" style={{maxWidth: 520}}>
                <h2 className="mb-3 text-center">Посилання недійсне</h2>
                <div className="alert alert-danger">
                    Посилання для скидання пароля недійсне або прострочене.
                </div>
            </div>
        );
    }

    return (
        <div className="container mt-4" style={{maxWidth: 520}}>
            <h2 className="mb-3 text-center">Встановити новий пароль</h2>
            {email && <p className="text-center text-muted mb-4">{email}</p>}
            <form onSubmit={submit}>
                <div className="mb-3">
                    <label className="form-label">Новий пароль</label>
                    <div className="input-group">
                        <input
                            type={show.pw ? "text" : "password"}
                            className="form-control"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Мін. 8 символів"
                            autoComplete="new-password"
                        />
                        <button
                            type="button"
                            className="btn btn-outline-secondary"
                            onClick={() => setShow(s => ({...s, pw: !s.pw}))}
                            aria-label={show.pw ? "Приховати пароль" : "Показати пароль"}
                            title={show.pw ? "Приховати пароль" : "Показати пароль"}
                        >
                            {show.pw ? "🙈" : "👀"}
                        </button>
                    </div>
                </div>
                <div className="mb-4">
                    <label className="form-label">Підтвердження пароля</label>
                    <div className="input-group">
                        <input
                            type={show.conf ? "text" : "password"}
                            className="form-control"
                            value={confirm}
                            onChange={(e) => setConfirm(e.target.value)}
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
                    <button className="btn btn-primary" type="submit" disabled={busy}>
                        Зберегти пароль
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ResetPassword;