
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

export const ProtectedRoute = ({ children, allowedRoles }) => {
    const [admin, setAdmin] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const response = await fetch(
                    "http://localhost:5002/checkAuth",
                    { credentials: "include" }
                );

                const data = await response.json();

                if (response.ok) {
                    setAdmin(data.admin);
                } else {
                    setAdmin(false);
                }
            } catch (error) {
                console.error("Authentication error:", error);
                setAdmin(false);
            } finally {
                setLoading(false);
            }
        };

        checkAuth();
    }, []);

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#fffdf8] text-[#073f70]">
                Checking authentication...
            </div>
        );
    }

    if (!admin) {
        return <Navigate to="/login" replace />;
    }

    if (allowedRoles && !allowedRoles.includes(admin.role)) {
        return <Navigate to="/login" replace />;
    }

    return children;
};
