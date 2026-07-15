"use client";

import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const ProtectedRoute = ({ allowedTypes, children }) => {
    const { user, userType, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading) {
            if (!user) {
                router.replace("/");
                return;
            }

            if (!allowedTypes.includes(userType)) {
                router.replace("/unauthorized");
            }
        }
    }, [loading, user, userType, router, allowedTypes]);

    if (loading) return <p>Loading...</p>;

    if (!user) return null;

    if (!allowedTypes.includes(userType)) return null;

    return children;
};

export default ProtectedRoute;