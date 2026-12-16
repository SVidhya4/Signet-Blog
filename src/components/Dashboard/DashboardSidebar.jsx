import { Plus, LayoutDashboard, FileText, Settings } from "lucide-react";
import { Link } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  SidebarMenuSkeleton,
  useSidebar,
} from "@/components/ui/sidebar";
import DashboardSidebarHeader from "./DashboardSidebarHeader";
import NavItem from "@/components/Dashboard/NavItem";
import Articles from "./Articles";
import UserAvatar from "./UserAvatar";
import { useSelector } from "react-redux";
import { postService } from "@/appwrite/post";
import { useQuery } from "@tanstack/react-query";
import UserMenuSkeleton from "../Loaders/UserMenuSkeleton";

const workspaceItems = [
  {
    title: "Overview",
    url: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "All articles",
    url: "/dashboard/posts",
    icon: FileText,
  },
];

function DashboardSidebar() {
  console.count("DashboardSidebar rendered");
  const authStatus = useSelector((state) => state.auth.status);
  const user = useSelector((state) => state.auth.userData);

  const { state } = useSidebar();
  const isCollapsed = state === "collapsed";
  console.log("Sidebar query conditions:", {
  authStatus,
  user,
  userId: user?.$id,
  enabled: authStatus === "authenticated" && !!user?.$id,
});
  const {
    data: recentPosts = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["posts", user?.$id],
    queryFn: async () =>{
    const response = await postService.getAllPostsByUser(user.$id);
    return response.rows;
  }
      , 
    enabled: authStatus === "authenticated" && !!user?.$id,
  });

  return (
    <Sidebar collapsible="icon" variant="sidebar">
      <DashboardSidebarHeader />
      <SidebarSeparator />
      <SidebarGroup>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              render={<Link to="/dashboard/create" />}
              tooltip="Create article"
            >
              <Plus />
              {!isCollapsed && <span>New article</span>}
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroup>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Workspace</SidebarGroupLabel>
          <SidebarMenu>
            {workspaceItems.map((item) => (
              <NavItem key={item.url} {...item} isCollapsed={isCollapsed} />
            ))}
          </SidebarMenu>
        </SidebarGroup>
        <SidebarGroup className="group-data-[collapsible=icon]:hidden">
          <SidebarGroupLabel>Recent articles</SidebarGroupLabel>
          {isLoading && (
            <SidebarMenu>
              {Array.from({ length: 5 }).map((_, index) => (
                <SidebarMenuItem key={index}>
                  <SidebarMenuSkeleton showIcon />
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          )}

          {!isLoading && isError && (
            <p className="py-12 text-center text-destructive">{error.message}</p>
          )}

          {!isLoading && !isError && recentPosts.length === 0 && (
            <p className="py-12 text-center text-muted-foreground">
              You haven't published any articles yet. Start by creating a new
              article!
            </p>
          )}
          {!isLoading && !isError && recentPosts.length > 0 && (
            <SidebarMenu>
              {recentPosts.map((post) => (
                <Articles key={post.$id} post={post} />
              ))}
            </SidebarMenu>
          )}
        </SidebarGroup>
      </SidebarContent>
      <SidebarSeparator />
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              render={<Link to="/dashboard/settings" />}
              tooltip="Settings"
            >
              <Settings />
              {!isCollapsed && <span>Settings</span>}
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            {authStatus === "initializing" ? (
              <UserMenuSkeleton isCollapsed={isCollapsed}/>
            ) : (<UserAvatar user={user} isCollapsed={isCollapsed} />)}
            
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}

export default DashboardSidebar;
