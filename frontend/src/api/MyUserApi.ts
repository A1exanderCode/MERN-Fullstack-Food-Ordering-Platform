import { useAuth0 } from "@auth0/auth0-react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import type { User } from "@/types";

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

type UpdateMyUserRequest = {
    name: string;
    addressLine1: string;
    country: string;
    city: string;
}

export const useUpdateMyUser = () => {
    const { getAccessTokenSilently } = useAuth0();

    const updateMyUserRequest = async (formData: UpdateMyUserRequest) => {
        const accessToken = await getAccessTokenSilently();

        const response = await fetch(`${API_BASE_URL}/api/my/user`, {
            method: "PUT",
            headers: {
                Authorization: `Bearer ${accessToken}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify(formData),
        });

        if(!response.ok){
            throw new Error("Failed to update user profile");
        }

        return response.json();
    };

    // Pass the fetch request to the useMutation hook, React Query can handle the request,
    //  which will handle the mutation state and provide useful methods for triggering the mutation and handling its result.
    // Destructuring the return value of useMutation, and we could get a function called mutateAsync, which is used to trigger the mutation, and we are gonna rename it to updateUser to make it clear, and some state variables like isLoading, isSuccess, isError, and error.
    const { 
        mutateAsync: updateUser, 
        isPending, 
        isSuccess, 
        isError, 
        error,
        reset
    } = useMutation({
        mutationFn: updateMyUserRequest,
    });

    if(isSuccess){
        toast.success("User profile updated successfully!");
    }

    if(error){
        toast.error(error.toString());
        reset(); // Reset the mutation state after showing the error toast
    }

    return { updateUser, isPending, isSuccess, isError, error };
}

export const useGetMyUser = () => {
    const { getAccessTokenSilently } = useAuth0();

    const getMyUserRequest = async (): Promise<User> => {
        const accessToken = await getAccessTokenSilently();

        const response = await fetch(`${API_BASE_URL}/api/my/user`, {
            method: "GET",
            headers: {
                Authorization: `Bearer ${accessToken}`,
                "Content-Type": "application/json",
            }
        });

        if(!response.ok){
            throw new Error("Failed to fetch user profile");
        }

        return response.json();
    };

    const { 
        data: currentUser,
        isPending, 
        error, 
    } = useQuery({
        queryKey: ["fetchCurrentUser"],
        queryFn: getMyUserRequest,
    });

    if(error){
        toast.error(error.toString());
    }

    return { currentUser, isPending, error };
};
