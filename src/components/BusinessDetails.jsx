import React, {useEffect, useState} from "react";
import {useParams, useNavigate} from "react-router-dom";
import api from "../utils/api";

const BusinessDetails = () => {
    const {businessId} = useParams();
    const navigate = useNavigate();

    const [business, setBusiness] = useState(null);
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [bRes, sRes] = await Promise.all([
                    api.get(`/businesses/${businessId}`),
                    api.get(`/businesses/${businessId}/services`)
                ]);
                setBusiness(bRes.data);
                setServices(sRes.data);
            } catch (err) {
                console.error("Помилка при завантаженні даних бізнесу:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [businessId]);

    const handleDeleteService = async (serviceId) => {
        if (!window.confirm("Ви впевнені, що хочете видалити цю послугу?")) return;
        try {
            await api.delete(`/businesses/${businessId}/services/${serviceId}`);
            setServices(prev => prev.filter(s => s.id !== serviceId));
        } catch (err) {
            console.error("Помилка при видаленні послуги:", err);
        }
    };

    const handleDeleteBusiness = async () => {
        if (!window.confirm("Видалити цей бізнес?")) return;
        try {
            await api.delete(`/businesses/${businessId}`);
            navigate("/admin/businesses");
        } catch (err) {
            console.error("Помилка при видаленні бізнесу:", err);
        }
    };

    if (loading) return <p className="text-center mt-5">Завантаження...</p>;
    if (!business) return <p className="text-center mt-5 text-danger">Бізнес не знайдено</p>;

    return (
        <div className="container mt-4">
            <div className="d-flex justify-content-between align-items-start mb-3">
                <div>
                    <h2 className="mb-2">{business.business_name}</h2>
                    <p className="text-muted mb-0">{business.description}</p>
                </div>
                <div className="d-flex gap-2">
                    <button
                        className="btn btn-outline-secondary"
                        onClick={() => navigate(`/admin/businesses/${businessId}/edit`)}
                    >
                        Редагувати бізнес
                    </button>
                    <button
                        className="btn btn-outline-danger"
                        onClick={handleDeleteBusiness}
                    >
                        Видалити бізнес
                    </button>
                    <button
                        className="btn btn-success"
                        onClick={() => navigate(`/admin/businesses/${businessId}/services/new`)}
                    >
                        ➕ Додати послугу
                    </button>
                </div>
            </div>

            <h4 className="mb-3">Послуги</h4>
            {services.length === 0 ? (
                <p className="text-muted">Послуг ще немає. Натисніть “Додати послугу”.</p>
            ) : (
                <div className="row">
                    {services.map((service) => (
                        <div className="col-md-6 mb-4" key={service.id}>
                            <div className="card shadow-sm border-0 h-100">
                                <div className="card-body d-flex flex-column">
                                    <h5 className="card-title">{service.service_name}</h5>
                                    <p className="card-text">{service.description}</p>
                                    <p className="text-muted mb-1">⏱ {service.duration_minutes} хв</p>
                                    <p className="text-muted">💶 {service.price_eur} €</p>
                                    <div className="mt-auto d-flex justify-content-between">
                                        <button
                                            className="btn btn-outline-secondary btn-sm"
                                            onClick={() => navigate(`/admin/businesses/${businessId}/services/${service.id}/edit`)}
                                        >
                                            Редагувати
                                        </button>
                                        <button
                                            className="btn btn-outline-danger btn-sm"
                                            onClick={() => handleDeleteService(service.id)}
                                        >
                                            Видалити
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default BusinessDetails;