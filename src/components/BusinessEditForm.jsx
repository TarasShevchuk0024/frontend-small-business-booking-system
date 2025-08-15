import React, {useEffect, useState} from "react";
import {useParams, useNavigate} from "react-router-dom";
import api from "../utils/api";

const BusinessEditForm = () => {
    const {businessId} = useParams();
    const navigate = useNavigate();

    const [form, setForm] = useState({business_name: "", description: ""});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            try {
                const res = await api.get(`/businesses/${businessId}`);
                setForm({
                    business_name: res.data.business_name ?? "",
                    description: res.data.description ?? "",
                });
            } catch (e) {
                console.error("Помилка при завантаженні бізнесу", e);
            } finally {
                setLoading(false);
            }
        };
        load();
    }, [businessId]);

    const handleChange = (e) => {
        const {name, value} = e.target;
        setForm((p) => ({...p, [name]: value}));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.put(`/businesses/${businessId}`, {
                id: businessId,                   // ⬅ додали id у тіло (часто обовʼязково для PUT)
                business_name: form.business_name,
                description: form.description
            });
            navigate("/admin/businesses");
        } catch (e) {
            const status = e?.response?.status;
            const data = e?.response?.data;
            console.error("Помилка при оновленні бізнесу", status, data, e);
            alert(
                `Не вдалося оновити бізнес.${status ? ` Код: ${status}.` : ""} ` +
                (data?.message ?? data?.error ?? "")
            );
        }
    };


    if (loading) return <p className="text-center mt-4">Завантаження...</p>;

    return (
        <div className="container mt-4" style={{maxWidth: 600}}>
            <h2 className="mb-4">Редагувати бізнес</h2>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">Назва бізнесу</label>
                    <input
                        className="form-control"
                        name="business_name"
                        value={form.business_name}
                        onChange={handleChange}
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
                        required
                    />
                </div>
                <div className="d-flex gap-2">
                    <button type="submit" className="btn btn-primary">Зберегти</button>
                    <button type="button" className="btn btn-secondary" onClick={() => navigate("/admin/businesses")}>
                        Скасувати
                    </button>
                </div>
            </form>
        </div>
    );
};

export default BusinessEditForm;