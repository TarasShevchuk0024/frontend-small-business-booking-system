import React, {useState} from "react";
import api from "../utils/api";
import {useNavigate} from "react-router-dom";

const AuthForm = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        email: "",
        password: "",
        first_name: "",
        last_name: "",
        phone_number: "",
        type: "ROLE_USER",
    });

    const navigate = useNavigate();

    const handleChange = (e) =>
        setFormData({...formData, [e.target.name]: e.target.value});

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isLogin) {
                const res = await api.post("/users/login", {
                    email: formData.email,
                    password: formData.password,
                });
                const {token} = res.data;
                localStorage.setItem("token", token);

                const payload = JSON.parse(atob(token.split(".")[1]));
                const role = payload.role;
                localStorage.setItem("role", role);

                window.dispatchEvent(new Event("role-change"));

                if (role === "ROLE_ADMIN") navigate("/admin");
                else navigate("/user/businesses");
            } else {
                const res = await api.post("/users/sign-up", {
                    first_name: formData.first_name,
                    last_name: formData.last_name,
                    email: formData.email,
                    password: formData.password,
                    phone_number: formData.phone_number,
                    type: formData.type,
                });
                if (res.data?.token || res.status === 201) {
                    alert("Реєстрація успішна! Тепер увійдіть до системи.");
                    setIsLogin(true);
                }
            }
        } catch (err) {
            console.error("Auth error:", err);
            alert("Помилка авторизації або реєстрації");
        }
    };

    return (
        <div className="container d-flex align-items-center justify-content-center" style={{minHeight: "70vh"}}>
            <div style={{width: "100%", maxWidth: 420}}>
                <h2 className="mb-2 fw-bold text-center">Small Business Booking System</h2>
                <p className="text-muted mb-4 text-center">
                    Сервіс для бронювання послуг малого бізнесу
                </p>

                <div className="card p-4 shadow-sm">
                    <div className="d-flex mb-3">
                        <button
                            className={`btn btn-link ${isLogin ? "fw-bold text-primary" : "text-secondary"}`}
                            onClick={() => setIsLogin(true)}
                        >
                            Вхід
                        </button>
                        <button
                            className={`btn btn-link ${!isLogin ? "fw-bold text-primary" : "text-secondary"}`}
                            onClick={() => setIsLogin(false)}
                        >
                            Реєстрація
                        </button>
                    </div>

                    <form onSubmit={handleSubmit}>
                        {!isLogin && (
                            <>
                                <div className="mb-2">
                                    <label className="form-label">Ім’я</label>
                                    <input type="text" className="form-control" name="first_name"
                                           value={formData.first_name} onChange={handleChange} required/>
                                </div>
                                <div className="mb-2">
                                    <label className="form-label">Прізвище</label>
                                    <input type="text" className="form-control" name="last_name"
                                           value={formData.last_name} onChange={handleChange} required/>
                                </div>
                                <div className="mb-2">
                                    <label className="form-label">Номер телефону</label>
                                    <input type="tel" className="form-control" name="phone_number"
                                           value={formData.phone_number} onChange={handleChange} required/>
                                </div>
                                <div className="mb-2">
                                    <label className="form-label">Роль</label>
                                    <select className="form-select" name="type" value={formData.type}
                                            onChange={handleChange}>
                                        <option value="ROLE_USER">Користувач</option>
                                        <option value="ROLE_ADMIN">Власник бізнесу</option>
                                    </select>
                                </div>
                            </>
                        )}

                        <div className="mb-2">
                            <label className="form-label">Email</label>
                            <input type="email" className="form-control" name="email" value={formData.email}
                                   onChange={handleChange} required/>
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Пароль</label>
                            <div className="input-group">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    className="form-control"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                />
                                <button
                                    type="button"
                                    className="btn btn-outline-secondary"
                                    onClick={() => setShowPassword((v) => !v)}
                                    aria-label={showPassword ? "Приховати пароль" : "Показати пароль"}
                                    title={showPassword ? "Приховати пароль" : "Показати пароль"}
                                >
                                    {showPassword ? "🙈" : "👀"}
                                </button>
                            </div>
                        </div>

                        <button type="submit" className="btn btn-primary w-100">
                            {isLogin ? "Увійти" : "Зареєструватися"}
                        </button>

                        {isLogin && (
                            <div className="mt-2 text-center">
                                <a href="/password/forgot" className="link-secondary">Забув пароль?</a>
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AuthForm;