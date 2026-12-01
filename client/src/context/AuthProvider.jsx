import { useState, useEffect } from "react";

import AuthContext from "./AuthContext";

import {
    loginUser,
    getCurrentUser
} from "../api/authApi";

function AuthProvider({ children }) {

    const [user, setUser] = useState(null);

    const [token, setToken] = useState(() => {
        return localStorage.getItem("crm_token");
    });

    const [loading, setLoading] = useState(true);

    // Restore authentication session
    useEffect(() => {

        let cancelled = false;

        const initializeAuth = async () => {

            const storedToken =
                localStorage.getItem("crm_token");

            if (!storedToken) {

                if (!cancelled) {
                    setLoading(false);
                }

                return;
            }

            try {

                const response = await getCurrentUser(storedToken);

                if (!cancelled) {
                    setUser(response.user);
                    setToken(storedToken);
                }

            } catch {

                if (!cancelled) {

                    localStorage.removeItem("crm_token");

                    setUser(null);
                    setToken(null);

                }

            } finally {

                if (!cancelled) {
                    setLoading(false);
                }

            }

        };

        initializeAuth();

        return () => {
            cancelled = true;
        };

    }, []);

    // Login user
    const login = async (credentials) => {

        const response = await loginUser(credentials);

        localStorage.setItem(
            "crm_token",
            response.token
        );

        try {

            const profileResponse = await getCurrentUser();

            setToken(response.token);
            setUser(profileResponse.user);

            return response;

        } catch (error) {

            localStorage.removeItem("crm_token");

            setToken(null);
            setUser(null);

            throw error;

        }

    };

    // Logout user
    const logout = () => {

        localStorage.removeItem("crm_token");

        setToken(null);
        setUser(null);

    };

    // Listen for unauthorized API responses
    useEffect(() => {

        const handleUnauthorized = () => {

            localStorage.removeItem("crm_token");

            setUser(null);
            setToken(null);
            setLoading(false);

        };

        window.addEventListener(
            "crm:unauthorized",
            handleUnauthorized
        );

        return () => {

            window.removeEventListener(
                "crm:unauthorized",
                handleUnauthorized
            );

        };

    }, []);

    const isAuthenticated = Boolean(user && token);

    const value = {
        user,
        token,
        loading,
        isAuthenticated,
        login,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );

}

export default AuthProvider;