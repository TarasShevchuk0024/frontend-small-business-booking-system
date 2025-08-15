import React, {useEffect, useState} from "react";
import {BrowserRouter as Router, Routes, Route, Navigate} from "react-router-dom";

import AuthForm from "./components/AuthForm";
import AdminDashboard from "./components/AdminDashboard";
import BusinessList from "./components/BusinessList";
import BookingList from "./components/BookingList";
import ServiceList from "./components/ServiceList";
import ServiceCreateForm from "./components/ServiceCreateForm";
import Notifications from "./components/Notifications";
import UserBusinessList from "./components/UserBusinessList";
import UserServiceList from "./components/UserServiceList";
import UserBookingList from "./components/UserBookingList";
import PrivateRoute from "./components/PrivateRoute";
import Footer from "./components/Footer";
import BusinessCreateForm from "./components/BusinessCreateForm";
import BusinessEditForm from "./components/BusinessEditForm";
import ServiceEditForm from "./components/ServiceEditForm";
import BusinessDetails from "./components/BusinessDetails";
import AdminNavbar from "./components/AdminNavbar";
import UserNavbar from "./components/UserNavbar";
import UsersList from "./components/UsersList";
import ChangeOwnPassword from "./components/ChangeOwnPassword";
import ForgotPassword from "./components/ForgotPassword";
import ResetPassword from "./components/ResetPassword";
import UserProfile from "./components/UserProfile";

const App = () => {
    const [role, setRole] = useState(localStorage.getItem("role"));

    useEffect(() => {
        const updateRole = () => setRole(localStorage.getItem("role") || null);
        window.addEventListener("role-change", updateRole);
        window.addEventListener("storage", updateRole);
        return () => {
            window.removeEventListener("role-change", updateRole);
            window.removeEventListener("storage", updateRole);
        };
    }, []);

    return (
        <Router>
            {role === "ROLE_ADMIN" && <AdminNavbar/>}
            {role === "ROLE_USER" && <UserNavbar/>}

            <Routes>
                <Route path="/" element={<Navigate to="/login" replace/>}/>

                <Route path="/login" element={<AuthForm/>}/>
                <Route path="/register" element={<AuthForm/>}/>

                <Route path="/password/forgot" element={<ForgotPassword/>}/>
                <Route path="/password/reset" element={<ResetPassword/>}/>
                <Route path="/users/password-reset" element={<ResetPassword/>}/>

                <Route
                    path="/user/businesses"
                    element={
                        <PrivateRoute requiredRole="ROLE_USER">
                            <UserBusinessList/>
                        </PrivateRoute>
                    }
                />
                <Route
                    path="/user/businesses/:id/services"
                    element={
                        <PrivateRoute requiredRole="ROLE_USER">
                            <UserServiceList/>
                        </PrivateRoute>
                    }
                />
                <Route
                    path="/user/bookings"
                    element={
                        <PrivateRoute requiredRole="ROLE_USER">
                            <UserBookingList/>
                        </PrivateRoute>
                    }
                />
                <Route
                    path="/user/account/profile"
                    element={
                        <PrivateRoute requiredRole="ROLE_USER">
                            <UserProfile/>
                        </PrivateRoute>
                    }
                />
                <Route
                    path="/user/account/password"
                    element={
                        <PrivateRoute requiredRole="ROLE_USER">
                            <ChangeOwnPassword/>
                        </PrivateRoute>
                    }
                />

                {/* ADMIN маршрути */}
                <Route
                    path="/admin"
                    element={
                        <PrivateRoute requiredRole="ROLE_ADMIN">
                            <AdminDashboard/>
                        </PrivateRoute>
                    }
                />
                <Route
                    path="/admin/businesses"
                    element={
                        <PrivateRoute requiredRole="ROLE_ADMIN">
                            <BusinessList/>
                        </PrivateRoute>
                    }
                />
                <Route
                    path="/admin/businesses/new"
                    element={
                        <PrivateRoute requiredRole="ROLE_ADMIN">
                            <BusinessCreateForm/>
                        </PrivateRoute>
                    }
                />
                <Route
                    path="/admin/businesses/:businessId"
                    element={
                        <PrivateRoute requiredRole="ROLE_ADMIN">
                            <BusinessDetails/>
                        </PrivateRoute>
                    }
                />
                <Route
                    path="/admin/businesses/:businessId/services"
                    element={
                        <PrivateRoute requiredRole="ROLE_ADMIN">
                            <ServiceList/>
                        </PrivateRoute>
                    }
                />
                <Route
                    path="/admin/businesses/:businessId/services/new"
                    element={
                        <PrivateRoute requiredRole="ROLE_ADMIN">
                            <ServiceCreateForm/>
                        </PrivateRoute>
                    }
                />
                <Route
                    path="/admin/bookings"
                    element={
                        <PrivateRoute requiredRole="ROLE_ADMIN">
                            <BookingList/>
                        </PrivateRoute>
                    }
                />
                <Route
                    path="/admin/notifications"
                    element={
                        <PrivateRoute requiredRole="ROLE_ADMIN">
                            <Notifications/>
                        </PrivateRoute>
                    }
                />
                <Route
                    path="/admin/users"
                    element={
                        <PrivateRoute requiredRole="ROLE_ADMIN">
                            <UsersList/>
                        </PrivateRoute>
                    }
                />
                <Route
                    path="/admin/businesses/:businessId/edit"
                    element={
                        <PrivateRoute requiredRole="ROLE_ADMIN">
                            <BusinessEditForm/>
                        </PrivateRoute>
                    }
                />
                <Route
                    path="/admin/businesses/:businessId/services/:serviceId/edit"
                    element={
                        <PrivateRoute requiredRole="ROLE_ADMIN">
                            <ServiceEditForm/>
                        </PrivateRoute>
                    }
                />
            </Routes>

            <Footer/>
        </Router>
    );
};

export default App;