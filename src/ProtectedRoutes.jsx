import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

export const ProtectedRoute = ({ children }) => {
    const [authenticated, setAuthenticated] = useState(null);

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const response = await fetch(
                    "http://localhost:5002/checkAuth",
                    {
                        credentials: "include"
                    }
                );

                setAuthenticated(response.ok);

            } catch (error) {
                console.error("Authentication error:", error);
                setAuthenticated(false);
            }
        };

        checkAuth();
    }, []);

    if (authenticated === null) {
        return <p>Checking authentication...</p>;
    }

    if (!authenticated) {
        return <Navigate to="/login" replace />;
    }

    return children;
};