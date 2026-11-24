import { SidebarMenuButton } from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";

function UserMenuSkeleton({ isCollapsed }) {
  return (
      <SidebarMenuButton tooltip="Profile" className="pointer-events-none">
        <Skeleton className="size-6 shrink-0 rounded-full" />
        {!isCollapsed && <Skeleton className="h-4 w-24" />}
      </SidebarMenuButton>
    );
}

export default UserMenuSkeleton