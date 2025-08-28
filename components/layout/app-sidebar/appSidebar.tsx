"use client"

import Link from "next/link"
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton,
    useSidebar,
} from "@/components/ui/sidebar"
import {
    Home,
    Boxes,
    BarChart3,
    Settings,
    Users,
    FileText,
    Bell,
    PieChart,
} from "lucide-react"
import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from "@/components/ui/avatar"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

const mainItems = [
    { title: "Dashboard", url: "/dashboard", icon: Home },
    { title: "Inventory", url: "/dashboard/inventory", icon: Boxes },
    { title: "Reports", url: "/dashboard/reports", icon: BarChart3 },
]

const manageItems = [
    { title: "Users", url: "/dashboard/users", icon: Users },
    { title: "Orders", url: "/dashboard/orders", icon: FileText },
    { title: "Notifications", url: "/dashboard/notifications", icon: Bell },
]

const analyticsItems = [
    { title: "Sales Analytics", url: "/dashboard/analytics/sales", icon: PieChart },
    { title: "Customer Insights", url: "/dashboard/analytics/customers", icon: Users },
]

export function AppSidebar() {
    const { state } = useSidebar() // collapsed | expanded

    const renderMenuItem = (item: { title: string; url: string; icon: any }) => (
        <SidebarMenuItem key={item.title}>
            <SidebarMenuButton asChild>
                <Link
                    href={item.url}
                    className={cn(
                        "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted transition-colors"
                    )}
                >
                    <item.icon className="h-5 w-5 text-muted-foreground" />
                    {state === "expanded" && <span>{item.title}</span>}
                </Link>
            </SidebarMenuButton>
        </SidebarMenuItem>
    )

    return (
        <Sidebar collapsible="icon">
            <SidebarContent>
                {/* Brand */}
                <SidebarGroup>
                    {state === "expanded" ? (
                        <SidebarGroupLabel className="text-lg font-bold tracking-tight px-3 mb-2">
                            Dynavo
                        </SidebarGroupLabel>
                    ) : (
                        <SidebarGroupLabel className="px-3 mb-2 text-lg font-bold">Dy</SidebarGroupLabel>
                    )}
                </SidebarGroup>

                {/* Main Nav */}
                <SidebarGroup>
                    {state === "expanded" && <SidebarGroupLabel>Main</SidebarGroupLabel>}
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {mainItems.map((item) =>
                                state === "collapsed" ? (
                                    <TooltipProvider key={item.title}>
                                        <Tooltip>
                                            <TooltipTrigger asChild>{renderMenuItem(item)}</TooltipTrigger>
                                            <TooltipContent side="right">{item.title}</TooltipContent>
                                        </Tooltip>
                                    </TooltipProvider>
                                ) : (
                                    renderMenuItem(item)
                                )
                            )}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>

                {/* Management */}
                <SidebarGroup>
                    {state === "expanded" && <SidebarGroupLabel>Management</SidebarGroupLabel>}
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {manageItems.map((item) =>
                                state === "collapsed" ? (
                                    <TooltipProvider key={item.title}>
                                        <Tooltip>
                                            <TooltipTrigger asChild>{renderMenuItem(item)}</TooltipTrigger>
                                            <TooltipContent side="right">{item.title}</TooltipContent>
                                        </Tooltip>
                                    </TooltipProvider>
                                ) : (
                                    renderMenuItem(item)
                                )
                            )}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>

                {/* Analytics */}
                <SidebarGroup>
                    {state === "expanded" && <SidebarGroupLabel>Analytics</SidebarGroupLabel>}
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {analyticsItems.map((item) =>
                                state === "collapsed" ? (
                                    <TooltipProvider key={item.title}>
                                        <Tooltip>
                                            <TooltipTrigger asChild>{renderMenuItem(item)}</TooltipTrigger>
                                            <TooltipContent side="right">{item.title}</TooltipContent>
                                        </Tooltip>
                                    </TooltipProvider>
                                ) : (
                                    renderMenuItem(item)
                                )
                            )}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>

            {/* Footer - User Card */}
            {/* Footer - User Card */}
            <SidebarFooter>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <button
                            className={cn(
                                "flex w-full items-center rounded-lg p-3 hover:bg-muted transition-colors",
                                state === "collapsed" ? "justify-center" : "gap-3"
                            )}
                        >
                            <div className="relative">
                                <Avatar
                                    className={cn(
                                        "transition-all",
                                        state === "collapsed" ? "h-8 w-8" : "h-10 w-10"
                                    )}
                                >
                                    <AvatarImage src="https://api.dicebear.com/6.x/avataaars/svg?seed=Umair" />
                                    <AvatarFallback>UP</AvatarFallback>
                                </Avatar>

                                {/* Status dot - reposition based on collapse state */}
                                <span
                                    className={cn(
                                        "absolute block rounded-full bg-green-500 ring-2 ring-background transition-all",
                                        state === "collapsed"
                                            ? "h-2 w-2 bottom-0 right-0"
                                            : "h-2.5 w-2.5 bottom-0 right-0"
                                    )}
                                />
                            </div>

                            {/* User details only if expanded */}
                            {state === "expanded" && (
                                <div className="flex flex-col items-start text-sm leading-tight">
                                    <span className="font-medium">Umair Phoenix</span>
                                    <span className="text-xs text-muted-foreground">
                                        Store Admin
                                    </span>
                                </div>
                            )}
                        </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-56" side="top">
                        <DropdownMenuLabel>My Account</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem asChild>
                            <Link href="/dashboard/profile">Profile</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                            <Link href="/dashboard/settings">Settings</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem>Logout</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </SidebarFooter>

        </Sidebar>
    )
}
