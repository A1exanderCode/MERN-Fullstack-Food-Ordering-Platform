import { useUpdateMyUser, useGetMyUser } from "@/api/MyUserApi";
import UserProfileForm from "@/forms/user-profile-form/UserProfileForm";

const UserProfilePage = () => {
    const { updateUser, isPending: isUpdatePending } = useUpdateMyUser();
    const { currentUser, isPending: isGetPending, error } = useGetMyUser();

    if (isGetPending) {
        return <p>Loading...</p>;
    }

    if (!currentUser) {
        return (
            <p role="alert">
                {error?.message ?? "Unable to load user profile"}
            </p>
        );
    }

    return(
        <UserProfileForm 
            currentUser={currentUser}
            onSave={updateUser}
            isLoading={isUpdatePending} 
        />
    )
}

export default UserProfilePage;


