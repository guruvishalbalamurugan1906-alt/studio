
"use client";

import { Navbar } from "@/components/layout/Navbar";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Video, FileText, ChevronRight, HeartPulse } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const userName = "Jane Doe";
  
  const upcomingAppointments = [
    {
      id: "app1",
      doctor: "Dr. Madan Mohan",
      specialty: "Cardiology",
      time: "Today, 2:30 PM",
      type: "Video",
      status: "Upcoming"
    },
    {
      id: "app2",
      doctor: "Dr. Arul Selvan",
      specialty: "Neurology",
      time: "Fri, Oct 25 - 10:00 AM",
      type: "In-Person",
      status: "Confirmed"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="font-headline text-3xl font-bold mb-2">Welcome back, {userName}!</h1>
          <p className="text-muted-foreground">You have 2 appointments scheduled for this week in Coimbatore.</p>
        </header>

        <QuickActions />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Appointments */}
          <div className="lg:col-span-2 space-y-8">
            <Card className="border-none shadow-sm overflow-hidden">
              <CardHeader className="flex flex-row items-center justify-between pb-2 bg-white">
                <CardTitle className="font-headline text-xl font-bold flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  Upcoming Appointments
                </CardTitle>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/appointments" className="text-primary hover:text-primary/80">
                    View All <ChevronRight className="h-4 w-4 ml-1" />
                  </Link>
                </Button>
              </CardHeader>
              <CardContent className="p-0">
                {upcomingAppointments.map((app, idx) => (
                  <div key={app.id} className={`p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t last:border-b-0 ${idx === 0 ? 'bg-primary/5' : 'bg-white'}`}>
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-full ${app.type === 'Video' ? 'bg-primary/10 text-primary' : 'bg-accent/10 text-accent'}`}>
                        {app.type === 'Video' ? <Video className="h-5 w-5" /> : <Clock className="h-5 w-5" />}
                      </div>
                      <div>
                        <h4 className="font-bold text-lg">{app.doctor}</h4>
                        <p className="text-sm text-muted-foreground">{app.specialty} • {app.type}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 w-full sm:w-auto">
                      <div className="text-right hidden sm:block">
                        <p className="font-semibold text-sm">{app.time}</p>
                        <p className="text-xs text-green-600 font-medium">{app.status}</p>
                      </div>
                      {app.type === 'Video' && idx === 0 ? (
                        <Button className="w-full sm:w-auto bg-primary text-white hover:bg-primary/90 rounded-full px-6">
                          Join Call
                        </Button>
                      ) : (
                        <Button variant="outline" className="w-full sm:w-auto rounded-full px-6">
                          Manage
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm bg-white">
              <CardHeader>
                <CardTitle className="font-headline text-xl font-bold flex items-center gap-2">
                  <FileText className="h-5 w-5 text-accent" />
                  Recent Health Records
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[1, 2].map((i) => (
                    <div key={i} className="flex items-center justify-between p-4 rounded-xl border hover:bg-muted/50 transition-colors cursor-pointer group">
                      <div className="flex items-center gap-4">
                        <div className="p-2 bg-gray-100 rounded-lg group-hover:bg-white transition-colors">
                          <FileText className="h-5 w-5 text-gray-500" />
                        </div>
                        <div>
                          <p className="font-medium">Lab Results: Blood Panel</p>
                          <p className="text-xs text-muted-foreground">Uploaded Oct {10 + i}, 2023</p>
                        </div>
                      </div>
                      <ChevronRight className="h-4 w-4 text-muted-foreground" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Profile & Info */}
          <div className="space-y-8">
            <Card className="border-none shadow-sm bg-primary text-primary-foreground overflow-hidden relative">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <ShieldIcon className="h-32 w-32" />
              </div>
              <CardContent className="p-8 relative z-10">
                <h3 className="font-headline text-2xl font-bold mb-4">Complete Your Profile</h3>
                <p className="text-primary-foreground/80 mb-6">
                  Providing your medical history helps doctors in Coimbatore give better care.
                </p>
                <div className="w-full bg-white/20 h-2 rounded-full mb-2">
                  <div className="bg-white w-2/3 h-full rounded-full" />
                </div>
                <p className="text-xs font-medium mb-6">65% Complete</p>
                <Button className="w-full bg-white text-primary hover:bg-white/90 font-bold rounded-full">
                  Finish Setup
                </Button>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm bg-white">
              <CardHeader>
                <CardTitle className="font-headline text-lg font-bold">Health Tip of the Day</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4">
                  <div className="bg-accent/10 p-3 rounded-full h-fit">
                    <HeartPulse className="h-6 w-6 text-accent" />
                  </div>
                  <p className="text-sm leading-relaxed">
                    Staying hydrated is crucial for your focus and energy. Aim for 8 glasses of water today!
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}

function ShieldIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
    </svg>
  );
}
