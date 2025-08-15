import React, {useState} from "react";
import api from "../utils/api";
import {useNavigate} from "react-router-dom";

const BusinessCreateForm = () => {
    const [form, setForm] = useState({business_name: "", description: ""});
    const navigate = useNavigate();

    const handleChange = (e) => {
        const {name, value} = e.target;
        setForm((p) => ({...p, [name]: value}));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post("/businesses", {
                business_name: form.business_name,
                description: form.description,
            });
            navigate("/admin/businesses");
        } catch (err) {
            console.error("Помилка створення бізнесу:", err);
            alert("Не вдалося створити бізнес.");
        }
    };

    return (
        <div className="container mt-4" style={{maxWidth: 600}}>
            <h2 className="mb-4">Створити бізнес</h2>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">Назва бізнесу</label>
                    <input
                        className="form-control"
                        name="business_name"
                        value={form.business_name}
                        onChange={handleChange}
                        placeholder="Напр.: Barbershop Classic"
                        required
                    />
                </div>
                <div className="mb-3">
                    <label className="form-label">Опис</label>
                    <textarea
                        className="form-control"
                        name="description"
                        rows="3"
                        value={form.description}
                        onChange={handleChange}
                        placeholder="Короткий опис вашого бізнесу"
                        required
                    />
                </div>
                <div className="d-flex gap-2">
                    <button type="submit" className="btn btn-success">Створити</button>
                    <button type="button" className="btn btn-secondary" onClick={() => navigate("/admin")}>
                        Скасувати
                    </button>
                </div>
            </form>
        </div>
    );
};

export default BusinessCreateForm;