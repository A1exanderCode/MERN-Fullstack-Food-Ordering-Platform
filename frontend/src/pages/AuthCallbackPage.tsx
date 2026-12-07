// This is where we will redirect the user after they have successfully authenticated with Auth0.

import { useCreateMyUser } from "@/api/MyUserApi";
import { useAuth0 } from "@auth0/auth0-react";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

// It would be inside the Auth0 provider
const AuthCallbackPage = () => {
    const { user, isLoading, isAuthenticated, error: authError } = useAuth0();
    const { createUser } = useCreateMyUser();
    const navigate = useNavigate();
    const started = useRef(false);
    const [createError, setCreateError] = useState<string | null>(null);

    useEffect(() => {
        if(
            isLoading ||
            !isAuthenticated ||
            !user?.sub ||
            !user?.email ||
            started.current
        ) {
            return;
        }

        started.current = true;

        const finishLogin = async () => {
            try {
                await createUser({ auth0Id: user.sub!, email: user.email! });
                navigate("/", { replace: true });
            } catch {
                setCreateError("Could not create your account. Please try again.");
            }
        };

        void finishLogin();
    }, [isLoading, isAuthenticated, user?.sub, user?.email, createUser, navigate]);
    
    if (authError) return <p>Login failed: {authError.message}</p>;
    if (createError) return <p>{createError}</p>;
    if (!isLoading && !isAuthenticated) return <p>Login did not complete.</p>;

    return <p>Finishing login...</p>;
}

export default AuthCallbackPage;