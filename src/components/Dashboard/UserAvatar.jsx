
import { Link } from "react-router-dom";
import { SidebarMenuButton } from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useSelector } from "react-redux";

function UserAvatar({isCollapsed }) {
  const user = useSelector((state) => state.auth.profileData);

  return (
    <SidebarMenuButton render={<Link to="/profile" />} tooltip="Profile">
      <Avatar className="size-6 shrink-0">
        <AvatarImage src={user?.avatar || ""} alt={user?.name || "User"} />
        <AvatarFallback>
          {user?.name?.charAt(0)?.toUpperCase() || "U"}
        </AvatarFallback>
      </Avatar>
      {!isCollapsed && (
        <span className="truncate">{user?.name || "Your profile"}</span>
      )}
    </SidebarMenuButton>
  );
}


export default UserAvatar;
