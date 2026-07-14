"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import useIsClient from "@/hooks/useIsClient"

function PrivateRoute({ children }) {
    const isClient = useIsClient()
    const router = useRouter()

    // Use useEffect to handle redirection based on authentication status
    useEffect(() => {
        if (isClient) {
            const studentId = localStorage.getItem("authToken");
            
            if (!studentId) {
                // If not authenticated, redirect to home page (or login page)
                router.push("/"); // Redirect to home page (or login page)
            } else {
                // If authenticated, redirect to dashboard
                router.push("/admin/dashboard"); // Redirect to dashboard
            }
        }
    }, [isClient, router]);

    // Since useEffect handles redirection, we render nothing during redirection
    if (isClient && !localStorage.getItem("authToken")) {
        return null; // Prevent rendering children while redirecting
    }

    // Render children when authenticated
    return <div>{children}</div>
}

export default PrivateRoute;