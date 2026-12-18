import { useAuth0 } from "@auth0/auth0-react";
import LoginButton from "./LoginButton";
import UsernameMenu from "./UsernameMenu";

const MainNav = () => {
    const { isLoading, isAuthenticated } = useAuth0();

    if (isLoading) return null;

    return (
        <span className="flex space-x-2 items-center">
            {isAuthenticated ? <UsernameMenu /> : <LoginButton />}
        </span>
    )
}

export default MainNav;