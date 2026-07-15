"use client";

import { ApiRequests } from "@/utils/ApiRequests";
import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [userType, setUserType] = useState(null);
    const [loading, setLoading] = useState(true);

    const logout = async () => {
        try {
            await ApiRequests("/user/logout", "POST", {}, {});
            setUser(null);
            setUserType(null);
        } catch (err) {
            console.log(err);
        }
    };

    const fetchMe = async () => {
        try {
            const res = await ApiRequests("/user/me", "GET", {}, {});
            setUser(res?.data);
            setUserType(res?.data?.role);
        } catch (err) {
            setUser(null);
            setUserType(null);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMe();
    }, []);

    return (
        <AuthContext.Provider
            value={{
                user,
                userType,
                loading,
                logout,
                fetchMe,
                setUser,
                setUserType,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);