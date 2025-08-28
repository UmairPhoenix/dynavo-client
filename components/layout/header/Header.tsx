"use client"

import { ReactNode } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, Bell } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export default function Header({ children }: { children?: ReactNode }) {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur">
      <div className="flex h-14 items-center gap-4 px-4">
        {/* Sidebar trigger (hamburger) */}
        {children}

        {/* Search input (desktop only) */}
        <div className="relative hidden sm:flex flex-1 items-center">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search products, sales, suppliers…"
            className="pl-9"
          />
        </div>

        {/* Notifications */}
        <Button size="icon" variant="ghost" className="ml-auto">
          <Bell className="h-5 w-5" />
        </Button>

        {/* Profile */}
        <Avatar>
          <AvatarFallback>UP</AvatarFallback>
        </Avatar>
      </div>
    </header>
  )
}
