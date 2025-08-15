import React, {useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import api from "../utils/api";

const BusinessList = () => {
    const [businesses, setBusinesses] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchBusinesses = async () => {
            try {
                const response = await api.get("/businesses");
                setBusinesses(response.data);
            } catch (error) {
                console.error("Помилка при завантаженні бізнесів", error);
            }
        };
        fetchBusinesses();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("Ви впевнені, що хочете видалити цей бізнес?")) return;
        try {
            await api.delete(`/businesses/${id}`);
            setBusinesses((prev) => prev.filter((b) => b.id !== id));
        } catch (error) {
            console.error("Помилка при видаленні бізнесу", error);
        }
    };

    const handleViewDetails = (id) => navigate(`/admin/businesses/${id}`);
    const handleEdit = (id) => navigate(`/admin/businesses/${id}/edit`);

    return (
        <div className="container mt-4">
            <h2 className="mb-4">Мої Бізнеси</h2>

            {businesses.length === 0 ? (
                <p className="text-center text-muted">
                    Бізнеси не знайдено. Перейдіть на головну панель і натисніть “Створити бізнес”.
                </p>
            ) : (
                <div className="row">
                    {businesses.map((business) => (
                        <div className="col-md-6 mb-4" key={business.id}>
                            <div className="card shadow-sm border-0 h-100">
                                <div className="card-body d-flex flex-column">
                                    <h5 className="card-title">{business.business_name}</h5>
                                    <p className="card-text">{business.description}</p>
                                    <div className="mt-auto d-flex justify-content-between flex-wrap gap-2">
                                        <button
                                            className="btn btn-primary"
                                            onClick={() => handleViewDetails(business.id)}
                                        >
                                            Переглянути
                                        </button>
                                        <button
                                            className="btn btn-outline-secondary"
                                            onClick={() => handleEdit(business.id)}
                                        >
                                            Редагувати
                                        </button>
                                        <button
                                            className="btn btn-outline-danger"
                                            onClick={() => handleDelete(business.id)}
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

export default BusinessList;