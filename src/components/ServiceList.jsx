import React, {useEffect, useState} from "react";
import {useParams, useNavigate} from "react-router-dom";
import api from "../utils/api";

const ServiceList = () => {
    const {businessId} = useParams();
    const [services, setServices] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchServices = async () => {
            try {
                const response = await api.get(`/businesses/${businessId}/services`);
                setServices(response.data);
            } catch (error) {
                console.error("Помилка при завантаженні послуг", error);
            }
        };

        fetchServices();
    }, [businessId]);

    const handleDelete = async (serviceId) => {
        if (!window.confirm("Ви впевнені, що хочете видалити цю послугу?")) return;
        try {
            await api.delete(`/businesses/${businessId}/services/${serviceId}`);
            setServices((prev) => prev.filter((s) => s.id !== serviceId));
        } catch (error) {
            console.error("Помилка при видаленні послуги", error);
        }
    };

    const handleCreate = () => {
        navigate(`/admin/businesses/${businessId}/services/new`);
    };

    const handleEdit = (serviceId) => {
        navigate(`/admin/businesses/${businessId}/services/${serviceId}/edit`);
    };

    const handleBack = () => {
        navigate("/admin/businesses");
    };

    return (
        <div className="container mt-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h2>Послуги бізнесу</h2>
                <div className="d-flex gap-2">
                    <button className="btn btn-secondary" onClick={handleBack}>
                        ⬅ Повернутись
                    </button>
                    <button className="btn btn-success" onClick={handleCreate}>
                        ➕ Додати нову послугу
                    </button>
                </div>
            </div>

            {services.length === 0 ? (
                <p className="text-center">Послуг ще не додано.</p>
            ) : (
                <div className="row">
                    {services.map((service) => (
                        <div className="col-md-6 mb-4" key={service.id}>
                            <div className="card border-0 shadow-sm h-100">
                                <div className="card-body d-flex flex-column">
                                    <h5 className="card-title">{service.service_name}</h5>
                                    <p className="card-text">{service.description}</p>
                                    <p className="text-muted mb-1">
                                        ⏱ {service.duration_minutes} хв
                                    </p>
                                    <p className="text-muted">💶 {service.price_eur} €</p>

                                    <div className="mt-auto d-flex gap-2">
                                        <button
                                            className="btn btn-outline-secondary"
                                            onClick={() => handleEdit(service.id)}
                                        >
                                            Редагувати
                                        </button>
                                        <button
                                            className="btn btn-outline-danger"
                                            onClick={() => handleDelete(service.id)}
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

export default ServiceList;