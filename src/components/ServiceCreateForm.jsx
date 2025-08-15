import React, {useState} from "react";
import {useParams, useNavigate} from "react-router-dom";
import api from "../utils/api";

const ServiceCreateForm = () => {
    const {businessId} = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        service_name: "",
        description: "",
        duration_minutes: "",
        price_eur: ""
    });

    const handleChange = (e) => {
        setFormData(prev => ({...prev, [e.target.name]: e.target.value}));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post(`/businesses/${businessId}/services`, {
                service_name: formData.service_name,
                description: formData.description,
                duration_minutes: Number(formData.duration_minutes),
                price_eur: Number(formData.price_eur)
            });
            alert("Послугу створено");
            navigate(`/admin/businesses/${businessId}/services`);
        } catch (error) {
            console.error("Помилка при створенні послуги:", error);
            alert("Не вдалося створити послугу");
        }
    };

    return (
        <div className="container mt-5" style={{maxWidth: 600}}>
            <h2 className="mb-4 text-center">Створення нової послуги</h2>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">Назва послуги</label>
                    <input
                        type="text"
                        name="service_name"
                        className="form-control"
                        value={formData.service_name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Опис</label>
                    <textarea
                        name="description"
                        className="form-control"
                        rows="3"
                        value={formData.description}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Тривалість (хв)</label>
                    <input
                        type="number"
                        name="duration_minutes"
                        className="form-control"
                        value={formData.duration_minutes}
                        onChange={handleChange}
                        min="1"
                        required
                    />
                </div>

                <div className="mb-4">
                    <label className="form-label">Ціна (€)</label>
                    <input
                        type="number"
                        name="price_eur"
                        className="form-control"
                        value={formData.price_eur}
                        onChange={handleChange}
                        step="0.01"
                        min="0"
                        required
                    />
                </div>

                <button type="submit" className="btn btn-success w-100">
                    Створити послугу
                </button>
            </form>
        </div>
    );
};

export default ServiceCreateForm;