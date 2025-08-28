"use client"

import { ReactNode } from "react"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import Header from "@/components/layout/header/Header"
import { AppSidebar } from "@/components/layout/app-sidebar/appSidebar"

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <div className="flex h-screen w-full">
        {/* Sidebar with menu + footer */}
        <AppSidebar />

        {/* Main Content */}
        <div className="flex flex-1 flex-col">
          <Header>
            <SidebarTrigger />
          </Header>

          <main className="flex-1 overflow-auto bg-background p-6">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}
