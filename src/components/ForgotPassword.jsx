import React, {useState} from "react";
import api from "../utils/api";

const ForgotPassword = () => {
    const [email, setEmail] = useState("");
    const [busy, setBusy] = useState(false);
    const [done, setDone] = useState(false);

    const submit = async (e) => {
        e.preventDefault();
        if (!email.trim()) return alert("Вкажіть email.");
        setBusy(true);
        try {
            await api.put("/users/passwords/reset", {email});
            setDone(true);
        } catch (e) {
            const code = e?.response?.status;
            const msg = e?.response?.data?.message || e?.response?.data?.error;
            console.error("Reset request error", e);
            setDone(true);
            if (code && code >= 500) alert(`Сталася помилка${msg ? `: ${msg}` : ""}`);
        } finally {
            setBusy(false);
        }
    };

    if (done) {
        return (
            <div className="container mt-4" style={{maxWidth: 520}}>
                <h2 className="mb-3 text-center">Скидання пароля</h2>
                <div className="alert alert-success">
                    Якщо такий email існує, ми надіслали лист із посиланням для скидання пароля.
                    Перевірте пошту (і папку «Спам»).
                </div>
            </div>
        );
    }

    return (
        <div className="container mt-4" style={{maxWidth: 520}}>
            <h2 className="mb-3 text-center">Забув пароль?</h2>
            <form onSubmit={submit}>
                <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input
                        type="email"
                        className="form-control"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="email"
                        placeholder="you@example.com"
                    />
                </div>
                <div className="d-flex gap-2">
                    <button type="submit" className="btn btn-primary" disabled={busy}>
                        Надіслати посилання
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ForgotPassword;