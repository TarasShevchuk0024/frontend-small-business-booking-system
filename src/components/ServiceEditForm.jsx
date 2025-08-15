import React, {useEffect, useState} from "react";
import {useParams, useNavigate} from "react-router-dom";
import api from "../utils/api";

const ServiceEditForm = () => {
    const {businessId, serviceId} = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        service_name: "",
        description: "",
        duration_minutes: "",
        price_eur: ""
    });

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchService = async () => {
            try {
                const response = await api.get(`/businesses/${businessId}/services/${serviceId}`);
                setFormData({
                    service_name: response.data.service_name,
                    description: response.data.description,
                    duration_minutes: response.data.duration_minutes,
                    price_eur: response.data.price_eur
                });
            } catch (error) {
                console.error("Помилка при завантаженні послуги", error);
            } finally {
                setLoading(false);
            }
        };

        fetchService();
    }, [businessId, serviceId]);

    const handleChange = (e) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.put(`/businesses/${businessId}/services/${serviceId}`, {
                ...formData,
                duration_minutes: Number(formData.duration_minutes),
                price_eur: Number(formData.price_eur)
            });
            navigate(`/admin/businesses/${businessId}/services`);
        } catch (error) {
            console.error("Помилка при оновленні послуги", error);
            alert("Не вдалося оновити послугу");
        }
    };

    const handleCancel = () => {
        navigate(`/admin/businesses/${businessId}/services`);
    };

    if (loading) {
        return <p className="text-center mt-4">Завантаження...</p>;
    }

    return (
        <div className="container mt-4" style={{maxWidth: "600px"}}>
            <h2 className="mb-4">Редагувати послугу</h2>
            <form onSubmit={handleSubmit}>

                <div className="mb-3">
                    <label className="form-label">Назва послуги</label>
                    <input
                        type="text"
                        className="form-control"
                        name="service_name"
                        value={formData.service_name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Опис</label>
                    <textarea
                        className="form-control"
                        name="description"
                        rows="4"
                        value={formData.description}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Тривалість (хв)</label>
                    <input
                        type="number"
                        className="form-control"
                        name="duration_minutes"
                        value={formData.duration_minutes}
                        onChange={handleChange}
                        required
                        min="1"
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Ціна (€)</label>
                    <input
                        type="number"
                        className="form-control"
                        name="price_eur"
                        value={formData.price_eur}
                        onChange={handleChange}
                        required
                        step="0.01"
                        min="0"
                    />
                </div>

                <div className="d-flex gap-2">
                    <button type="submit" className="btn btn-primary">
                        Зберегти зміни
                    </button>
                    <button type="button" className="btn btn-secondary" onClick={handleCancel}>
                        Скасувати
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ServiceEditForm;