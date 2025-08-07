
import { useState } from "react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminTickets } from "@/components/admin/AdminTickets";
import { AdminUsers } from "@/components/admin/AdminUsers";
import { AdminAnalytics } from "@/components/admin/AdminAnalytics";
import { AdminSettings } from "@/components/admin/AdminSettings";
import AdminChat from "@/components/admin/AdminChat";
import { SidebarProvider } from "@/components/ui/sidebar";

const AdminDashboard = () => {
  const [activeSection, setActiveSection] = useState("tickets");

  const renderActiveSection = () => {
    switch (activeSection) {
      case "tickets":
        return <AdminTickets />;
      case "users":
        return <AdminUsers />;
      case "chat":
        return <AdminChat />;
      case "analytics":
        return <AdminAnalytics />;
      case "settings":
        return <AdminSettings />;
      default:
        return <AdminTickets />;
    }
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AdminSidebar activeSection={activeSection} setActiveSection={setActiveSection} />
        <main className="flex-1 p-6">
          {renderActiveSection()}
        </main>
      </div>
    </SidebarProvider>
  );
};

export default AdminDashboard;
