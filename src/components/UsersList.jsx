import React, {useEffect, useMemo, useState} from "react";
import api from "../utils/api";

function getCurrentUserIdFromToken() {
    const TOKEN_KEYS = ["token", "accessToken", "jwt"];
    let token = null;
    for (const k of TOKEN_KEYS) {
        token = localStorage.getItem(k) || sessionStorage.getItem(k);
        if (token) break;
    }
    if (!token) return null;
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    try {
        const payloadJson = JSON.parse(atob(parts[1]));
        return (
            payloadJson.userId ||
            payloadJson.id ||
            payloadJson.uid ||
            (typeof payloadJson.sub === "string" && payloadJson.sub.length > 20 ? payloadJson.sub : null) ||
            null
        );
    } catch {
        return null;
    }
}

function normalizeUser(u) {
    return {
        id: u.id,
        firstName: u.firstName ?? u.first_name ?? "",
        lastName: u.lastName ?? u.last_name ?? "",
        email: u.email ?? "",
        phoneNumber: u.phoneNumber ?? u.phone_number ?? "",
        type: u.type ?? "ROLE_USER",
        status: u.status ?? "ACTIVE",
    };
}

const UsersList = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingId, setEditingId] = useState(null);
    const [form, setForm] = useState({
        id: "",
        firstName: "",
        lastName: "",
        email: "",
        phoneNumber: "",
        type: "ROLE_USER",
        status: "ACTIVE",
    });
    const [busy, setBusy] = useState(false);

    // 🔎 стейти для пошуку/фільтрів
    const [q, setQ] = useState("");
    const [roleFilter, setRoleFilter] = useState("ALL");
    const [statusFilter, setStatusFilter] = useState("ALL");

    const currentUserId = useMemo(() => getCurrentUserIdFromToken(), []);

    const load = async () => {
        setLoading(true);
        try {
            const res = await api.get("/users");
            const list = Array.isArray(res.data) ? res.data.map(normalizeUser) : [];
            setUsers(list);
        } catch (e) {
            console.error("Не вдалося завантажити користувачів", e);
            setUsers([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        load();
    }, []);

    // ✨ відфільтрований список
    const filteredUsers = useMemo(() => {
        const ql = q.trim().toLowerCase();
        return users.filter(u => {
            const matchQ =
                ql === "" ||
                [u.firstName, u.lastName, u.email, u.phoneNumber]
                    .some(v => (v || "").toLowerCase().includes(ql));

            const matchRole = roleFilter === "ALL" || u.type === roleFilter;
            const matchStatus = statusFilter === "ALL" || u.status === statusFilter;

            return matchQ && matchRole && matchStatus;
        });
    }, [users, q, roleFilter, statusFilter]);

    const startEdit = (u) => {
        setEditingId(u.id);
        setForm({...u});
    };

    const cancelEdit = () => {
        setEditingId(null);
        setForm({
            id: "",
            firstName: "",
            lastName: "",
            email: "",
            phoneNumber: "",
            type: "ROLE_USER",
            status: "ACTIVE",
        });
    };

    const onChange = (e) => {
        const {name, value} = e.target;
        setForm((f) => ({...f, [name]: value}));
    };

    const saveUser = async () => {
        setBusy(true);
        try {
            // Бекенд очікує snake_case + обовʼязковий status
            await api.put("/users", {
                id: form.id,
                first_name: form.firstName,
                last_name: form.lastName,
                email: form.email,
                phone_number: form.phoneNumber,
                type: form.type,      // ROLE_ADMIN | ROLE_USER
                status: form.status,  // ACTIVE | BLOCKED | PENDING
            });

            setUsers((prev) => prev.map((u) => (u.id === form.id ? {...form} : u)));
            cancelEdit();
        } catch (e) {
            const code = e?.response?.status;
            const msg = e?.response?.data?.message || e?.response?.data?.error;
            console.error("Помилка при збереженні користувача", e);
            alert(`Не вдалося зберегти${code ? ` (${code})` : ""}${msg ? `: ${msg}` : ""}`);
        } finally {
            setBusy(false);
        }
    };

    const removeUser = async (id) => {
        if (!window.confirm("Видалити цього користувача? Дію не можна скасувати.")) return;
        setBusy(true);
        try {
            await api.delete(`/users/${id}`);
            setUsers((prev) => prev.filter((u) => u.id !== id));
        } catch (e) {
            const code = e?.response?.status;
            const msg = e?.response?.data?.message || e?.response?.data?.error;
            console.error("Помилка при видаленні користувача", e);
            if (code === 403) alert("Видалення самого себе заборонено (403).");
            else alert(`Не вдалося видалити${code ? ` (${code})` : ""}${msg ? `: ${msg}` : ""}`);
        } finally {
            setBusy(false);
        }
    };

    if (loading) return <div className="container mt-4">Завантаження...</div>;

    return (
        <div className="container mt-4">
            <h2 className="text-center mb-4">Користувачі</h2>

            {/* 🔎 Панель пошуку/фільтрів */}
            <div className="row g-2 mb-3">
                <div className="col-12 col-md-6">
                    <input
                        className="form-control"
                        placeholder="Пошук: ім'я, прізвище, email, телефон..."
                        value={q}
                        onChange={(e) => setQ(e.target.value)}
                    />
                </div>
                <div className="col-6 col-md-3 col-lg-2">
                    <select
                        className="form-select"
                        value={roleFilter}
                        onChange={(e) => setRoleFilter(e.target.value)}
                    >
                        <option value="ALL">Всі ролі</option>
                        <option value="ROLE_ADMIN">ROLE_ADMIN</option>
                        <option value="ROLE_USER">ROLE_USER</option>
                    </select>
                </div>
                <div className="col-6 col-md-3 col-lg-2">
                    <select
                        className="form-select"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                    >
                        <option value="ALL">Всі статуси</option>
                        <option value="ACTIVE">ACTIVE</option>
                        <option value="BLOCKED">BLOCKED</option>
                        <option value="PENDING">PENDING</option>
                    </select>
                </div>
                <div className="col-12 col-lg-2">
                    <button
                        className="btn btn-outline-secondary w-100"
                        onClick={() => {
                            setQ("");
                            setRoleFilter("ALL");
                            setStatusFilter("ALL");
                        }}
                    >
                        Скинути
                    </button>
                </div>
            </div>

            {users.length === 0 ? (
                <p className="text-center">Користувачів поки немає.</p>
            ) : (
                <div className="table-responsive">
                    <table className="table table-bordered table-hover align-middle">
                        <thead className="table-light">
                        <tr>
                            <th>Імʼя</th>
                            <th>Прізвище</th>
                            <th>Email</th>
                            <th>Телефон</th>
                            <th>Роль</th>
                            <th>Статус</th>
                            <th style={{width: 260}}>Дія</th>
                        </tr>
                        </thead>
                        <tbody>
                        {filteredUsers.map((u) =>
                                editingId === u.id ? (
                                    <tr key={u.id}>
                                        <td><input className="form-control form-control-sm" name="firstName"
                                                   value={form.firstName} onChange={onChange}/></td>
                                        <td><input className="form-control form-control-sm" name="lastName"
                                                   value={form.lastName} onChange={onChange}/></td>
                                        <td><input className="form-control form-control-sm" name="email" type="email"
                                                   value={form.email} onChange={onChange}/></td>
                                        <td><input className="form-control form-control-sm" name="phoneNumber"
                                                   value={form.phoneNumber} onChange={onChange}/></td>
                                        <td>
                                            <select className="form-select form-select-sm" name="type" value={form.type}
                                                    onChange={onChange}>
                                                <option value="ROLE_USER">ROLE_USER</option>
                                                <option value="ROLE_ADMIN">ROLE_ADMIN</option>
                                            </select>
                                        </td>
                                        <td>
                                            <select className="form-select form-select-sm" name="status" value={form.status}
                                                    onChange={onChange}>
                                                <option value="ACTIVE">ACTIVE</option>
                                                <option value="BLOCKED">BLOCKED</option>
                                                <option value="PENDING">PENDING</option>
                                            </select>
                                        </td>
                                        <td className="d-flex gap-2">
                                            <button className="btn btn-sm btn-primary" onClick={saveUser}
                                                    disabled={busy}>Зберегти
                                            </button>
                                            <button className="btn btn-sm btn-outline-secondary" onClick={cancelEdit}
                                                    disabled={busy}>Скасувати
                                            </button>
                                        </td>
                                    </tr>
                                ) : (
                                    <tr key={u.id}>
                                        <td>{u.firstName}</td>
                                        <td>{u.lastName}</td>
                                        <td>{u.email}</td>
                                        <td>{u.phoneNumber}</td>
                                        <td>
                                            <span
                                                className={u.type === "ROLE_ADMIN" ? "badge bg-dark" : "badge bg-secondary"}>{u.type}</span>
                                        </td>
                                        <td>
                      <span className={
                          u.status === "ACTIVE" ? "badge bg-success" :
                              u.status === "BLOCKED" ? "badge bg-danger" :
                                  "badge bg-warning text-dark"
                      }>
                        {u.status}
                      </span>
                                        </td>
                                        <td className="d-flex gap-2">
                                            <button className="btn btn-sm btn-outline-primary" onClick={() => startEdit(u)}
                                                    disabled={busy}>Редагувати
                                            </button>
                                            <button
                                                className="btn btn-sm btn-outline-danger"
                                                onClick={() => removeUser(u.id)}
                                                disabled={busy || (currentUserId && String(currentUserId) === String(u.id))}
                                                title={currentUserId && String(currentUserId) === String(u.id) ? "Не можна видалити самого себе" : ""}
                                            >
                                                Видалити
                                            </button>
                                        </td>
                                    </tr>
                                )
                        )}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default UsersList;