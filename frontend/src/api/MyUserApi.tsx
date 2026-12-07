import { useAuth0 } from "@auth0/auth0-react";
import { useMutation } from "@tanstack/react-query";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

type CreateUserRequest = {
    auth0Id: string;
    email: string;
};

// Custom Hook
export const useCreateMyUser = () => {
    const { getAccessTokenSilently } = useAuth0();

    // 1. Define the actual HTTP request
    const createMyUserRequest = async (user: CreateUserRequest) => {
        const accessToken = await getAccessTokenSilently();
        const response = await fetch(`${API_BASE_URL}/api/my/user`, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${accessToken}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify(user)
        });

        if (!response.ok) {
            throw new Error("Failed to create user");
        }

    };

    // 2. Configure TanStack Query
    const mutation = useMutation({
        mutationFn: createMyUserRequest,
    });

    // 3. Return the functions and states needed by the component
    // Expose the mutation's functionality to components.
    return {
        createUser: mutation.mutateAsync,
        isPending: mutation.isPending,
        isError: mutation.isError,
        isSuccess: mutation.isSuccess,
    };
};
