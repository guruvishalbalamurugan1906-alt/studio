
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageSquare, Calendar, Search, Video } from "lucide-react";
import Link from "next/link";

const actions = [
  {
    title: "AI Symptom Checker",
    description: "Get instant AI insights about your symptoms.",
    icon: MessageSquare,
    href: "/chat",
    color: "bg-primary/10 text-primary"
  },
  {
    title: "Book Appointment",
    description: "Find a doctor and schedule your next visit.",
    icon: Calendar,
    href: "/providers",
    color: "bg-accent/10 text-accent"
  },
  {
    title: "Consultation History",
    description: "View your past medical records and notes.",
    icon: Search,
    href: "/health",
    color: "bg-blue-500/10 text-blue-500"
  },
  {
    title: "Instant Care",
    description: "Join a virtual waiting room for urgent needs.",
    icon: Video,
    href: "/video/urgent",
    color: "bg-green-500/10 text-green-500"
  }
];

export function QuickActions() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {actions.map((action) => (
        <Link key={action.title} href={action.href}>
          <Card className="hover:shadow-md transition-all cursor-pointer border-none shadow-sm h-full group">
            <CardContent className="p-6 flex flex-col h-full">
              <div className={`p-3 rounded-xl w-fit mb-4 ${action.color} group-hover:scale-110 transition-transform`}>
                <action.icon className="h-6 w-6" />
              </div>
              <h3 className="font-headline font-semibold text-lg mb-2">{action.title}</h3>
              <p className="text-sm text-muted-foreground flex-grow">{action.description}</p>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
}
