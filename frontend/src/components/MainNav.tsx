import { useAuth0 } from "@auth0/auth0-react";
import { Button } from "./ui/button";
import LoginButton from "./LoginButton";
import UsernameMenu from "./UsernameMenu";

const MainNav = () => {
    const { loginWithRedirect, isAuthenticated } = useAuth0();

     return (
        <span className="flex space-x-2 items-center">
            {isAuthenticated ? <UsernameMenu /> : <LoginButton />}
        </span>
     )
}

export default MainNav;