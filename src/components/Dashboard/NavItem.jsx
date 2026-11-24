
import { Link } from "react-router-dom";
import { SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";

function NavItem({ title, url, icon: Icon, isCollapsed }) {
  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        render={<Link to={url} />}
        tooltip={title}
      >
        <Icon />
        {!isCollapsed && <span>{title}</span>}
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}

export default NavItem;
