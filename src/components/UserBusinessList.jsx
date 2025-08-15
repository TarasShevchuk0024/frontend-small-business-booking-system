import React, {useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import api from "../utils/api";

const UserBusinessList = () => {
    const [businesses, setBusinesses] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const load = async () => {
            try {
                const res = await api.get("/businesses");
                setBusinesses(res.data);
            } catch (e) {
                console.error("Помилка завантаження бізнесів", e);
            }
        };
        load();
    }, []);

    return (
        <div className="container mt-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>Доступні бізнеси</h2>
                <button className="btn btn-outline-primary" onClick={() => navigate("/user/bookings")}>
                    Мої бронювання
                </button>
            </div>

            {businesses.length === 0 ? (
                <p className="text-muted">Поки немає доступних бізнесів.</p>
            ) : (
                <div className="row">
                    {businesses.map((b) => (
                        <div className="col-md-6 mb-4" key={b.id}>
                            <div className="card shadow-sm h-100">
                                <div className="card-body d-flex flex-column">
                                    <h5 className="card-title">{b.business_name}</h5>
                                    <p className="card-text">{b.description}</p>
                                    <button
                                        className="btn btn-primary mt-auto"
                                        onClick={() => navigate(`/user/businesses/${b.id}/services`)}
                                    >
                                        Переглянути послуги
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default UserBusinessList;