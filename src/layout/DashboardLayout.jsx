import { Outlet } from "react-router-dom";
import { SidebarProvider } from "@/components/ui/sidebar";
import DashboardSidebar from "@/components/Dashboard/DashboardSidebar";
import Header from "@/components/Header/Header";

function DashboardLayout() {
  return (
    <div className="flex h-svh flex-col overflow-hidden">
      {/* Header */}
      <div className="z-50 shrink-0">
        <Header />
      </div>

      {/* Dashboard workspace */}
      <SidebarProvider
        defaultOpen={true}
        className="relative flex min-h-0 flex-1 overflow-hidden"
      >
        <DashboardSidebar />

        <main className="min-h-0 min-w-0 flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </SidebarProvider>
    </div>
  );
}

export default DashboardLayout;