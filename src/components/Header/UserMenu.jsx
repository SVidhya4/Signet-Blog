import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { authService } from "@/appwrite/auth";
import { logout as authLogout } from "@/features/auth/authSlice";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function UserMenu() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const authStatus = useSelector((state) => state.auth.status);
  const userData = useSelector((state) => state.auth.profileData);

  const logout = () => {
    authService
      .logout()
      .then(() => {
        dispatch(authLogout());
        navigate("/login");
      })
      .catch((error) => {
        console.error("Logout failed:", error);
      });
  };

  return authStatus === "authenticated" ? (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="ghost" size="icon" className="rounded-full" />}
      >
        <Avatar className="size-9">
          <AvatarImage
            src={userData?.avatar || ""}
            alt={userData?.name || "User"}
          />
          <AvatarFallback>
            {userData?.name?.charAt(0)?.toUpperCase() || "U"}
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => navigate("/dashboard")}>
          Dashboard
        </DropdownMenuItem>
        <DropdownMenuItem onClick={logout}>Logout</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ) : (
    <div className="flex gap-2">
      <Button
        variant="outline"
        className="h-9 px-4"
        onClick={() => {
          navigate("/login");
        }}
      >
        Login
      </Button>

      <Button
        variant="outline"
        className="h-9 px-4"
        onClick={() => {
          navigate("/signup");
        }}
      >
        Sign Up
      </Button>
    </div>
  );
}

export default UserMenu;
