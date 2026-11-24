import { useState } from "react";
import { 
    SidebarHeader,
    useSidebar } from "@/components/ui/sidebar";
    import {
  PanelLeft,
  PanelLeftClose,
    } from "lucide-react";
    import Logo from "@/components/ui/Logo";

function DashboardSidebarHeader() {

      const { state, isMobile, toggleSidebar, setOpenMobile } = useSidebar();

  const handleToggle = () => {
    if (isMobile) {
      setOpenMobile(false);
    } else {
      toggleSidebar();
    }
  };
  const [isHovered, setIsHovered] = useState(false);

  const isCollapsed = state === "collapsed";

  return (
    <SidebarHeader>
        <button
          type="button"
          onClick={handleToggle}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="flex h-10 w-full items-center gap-3 rounded-md px-2 hover:bg-sidebar-accent group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:gap-0 group-data-[collapsible=icon]:px-0"
        >
          {isCollapsed && isHovered ? (
            <PanelLeft className="size-5 shrink-0" />
          ) : (
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full">
              <Logo className="size-6" />
            </span>
          )}

          {!isCollapsed && (
            <PanelLeftClose className="ml-auto size-4 text-muted-foreground" />
          )}
        </button>
      </SidebarHeader>
  )
}

export default  DashboardSidebarHeader