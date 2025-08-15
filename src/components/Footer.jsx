import React from "react";

const Footer = () => {
    return (
        <footer
            className="bg-light text-center text-muted py-2"
            style={{
                position: "fixed",
                bottom: 0,
                left: 0,
                width: "100%",
                borderTop: "1px solid #ddd",
                backgroundColor: "#f8f9fa",
                zIndex: 100
            }}
        >
            © 2025 Small Business Booking System. Усі права захищено.
        </footer>
    );
};

export default Footer;