import { CircleUserRound, Menu } from "lucide-react";
import { useAuth0 } from "@auth0/auth0-react";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "./ui/sheet";
import MobileNavLinks from "./MobileNavLinks";

const MobileNav = () => {
    const { isAuthenticated, loginWithRedirect, user } = useAuth0();

    return (
        <Sheet>
            <SheetTrigger>
                <Menu className="text-orange-500" />
            </SheetTrigger>
            <SheetContent>
                <SheetTitle className="text-center text-l font-bold text-orange-500 py-4 px-4">
                    {isAuthenticated ? (
                            <span className="flex items-center gap-2">
                                <CircleUserRound className="text-orange-500" />
                                {user?.email}
                            </span>
                        ) : (
                            <span>Welcome to MernEats.com!</span>
                        )}
                </SheetTitle>
                <Separator />
                <SheetDescription className="flex flex-col items-center gap-4">
                    {isAuthenticated ? (
                        <MobileNavLinks />
                    ) : (
                        <Button
                            onClick={() => loginWithRedirect()}
                            className="text-xl font-bold bg-orange-500 hover:bg-orange-600 py-2"
                        >
                            Log In
                        </Button>
                    )}
                </SheetDescription>
            </SheetContent>
        </Sheet>
    )
}

export default MobileNav;