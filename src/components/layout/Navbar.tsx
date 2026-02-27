
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { HeartPulse, User, Calendar, MessageSquare, Search, LogOut } from "lucide-react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const isAuthPage = pathname.startsWith("/auth");

  if (isAuthPage) return null;

  const navItems = [
    { label: "Dashboard", href: "/dashboard", icon: Calendar },
    { label: "Providers", href: "/providers", icon: Search },
    { label: "Symptom Checker", href: "/chat", icon: MessageSquare },
    { label: "My Health", href: "/health", icon: HeartPulse },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-primary p-1.5 rounded-lg">
            <HeartPulse className="h-6 w-6 text-primary-foreground" />
          </div>
          <span className="font-headline text-xl font-bold tracking-tight text-primary">HealConnect</span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary flex items-center gap-1.5",
                  pathname === item.href ? "text-primary" : "text-muted-foreground"
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="md:hidden">
            <Search className="h-5 w-5" />
          </Button>
          <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center text-primary font-bold text-xs cursor-pointer border hover:border-primary transition-all">
            JD
          </div>
          <Button variant="ghost" size="icon" title="Logout">
            <LogOut className="h-5 w-5 text-muted-foreground" />
          </Button>
        </div>
      </div>
    </nav>
  );
}
