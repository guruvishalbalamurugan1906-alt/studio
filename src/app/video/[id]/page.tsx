
"use client";

import { useState, useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Video, Mic, MicOff, VideoOff, PhoneOff, Settings, 
  MessageSquare, Users, Shield, Loader2, Maximize
} from "lucide-react";
import Image from "next/image";
import { doctors } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";

export default function VideoConsultationPage({ params }: { params: { id: string } }) {
  const [isCameraOn, setIsCameraOn] = useState(true);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isConnected, setIsConnected] = useState(false);
  const [activeTab, setActiveTab] = useState<"chat" | "vitals">("chat");

  const doctor = doctors[0]; // Simulation

  useEffect(() => {
    const timer = setTimeout(() => setIsConnected(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col">
      {/* Consultation Header */}
      <header className="h-16 bg-zinc-900 border-b border-white/5 flex items-center justify-between px-6">
        <div className="flex items-center gap-4">
          <Badge className="bg-green-500/10 text-green-500 border-green-500/20 hover:bg-green-500/20">
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse mr-2" />
            Live Consultation
          </Badge>
          <div className="h-4 w-px bg-white/20" />
          <h2 className="font-headline font-bold text-lg hidden sm:block">Session with {doctor.name}</h2>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-2 mr-4 bg-zinc-800 rounded-full px-4 py-1.5 text-xs text-white/70">
            <Shield className="h-3.5 w-3.5 text-primary" />
            End-to-End Encrypted
          </div>
          <Button variant="ghost" size="icon" className="text-white/70 hover:text-white">
            <Settings className="h-5 w-5" />
          </Button>
          <Button variant="destructive" size="sm" className="rounded-full px-6 font-bold">
            <PhoneOff className="h-4 w-4 mr-2" />
            Leave
          </Button>
        </div>
      </header>

      <main className="flex-1 flex flex-col lg:flex-row p-4 gap-4 overflow-hidden">
        {/* Video Area */}
        <div className="flex-1 relative bg-zinc-900 rounded-3xl overflow-hidden shadow-2xl">
          {!isConnected ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-900 z-50">
              <div className="relative mb-6">
                <div className="h-24 w-24 rounded-full border-4 border-primary/20 flex items-center justify-center">
                  <div className="h-20 w-20 rounded-full border-4 border-primary border-t-transparent animate-spin" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Video className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h3 className="font-headline text-2xl font-bold mb-2">Connecting to {doctor.name}</h3>
              <p className="text-white/50">Verifying secure channel...</p>
            </div>
          ) : (
            <>
              {/* Doctor Video */}
              <div className="absolute inset-0 group">
                <Image 
                  src={doctor.imageUrl} 
                  alt="Doctor Video" 
                  fill 
                  className="object-cover opacity-90"
                />
                <div className="absolute bottom-6 left-6 bg-black/40 backdrop-blur-md p-3 rounded-2xl flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center">
                    <Users className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-bold text-sm leading-none">{doctor.name}</p>
                    <p className="text-[10px] text-white/60 uppercase tracking-widest mt-1">Host • Specialist</p>
                  </div>
                </div>
              </div>

              {/* Patient Video (Self View) */}
              <div className="absolute top-6 right-6 w-48 h-64 bg-zinc-800 rounded-2xl border-2 border-white/10 shadow-2xl overflow-hidden">
                <div className="absolute inset-0 bg-zinc-700 flex items-center justify-center">
                  {!isCameraOn ? (
                    <VideoOff className="h-12 w-12 text-white/20" />
                  ) : (
                    <Image src="https://picsum.photos/seed/patient/400/400" alt="Self View" fill className="object-cover" />
                  )}
                </div>
                <div className="absolute bottom-2 right-2 flex items-center gap-1.5 bg-black/40 backdrop-blur-sm px-2 py-1 rounded-lg text-[10px] font-bold">
                  {!isMicOn && <MicOff className="h-3 w-3 text-red-500" />}
                  You
                </div>
              </div>

              {/* Controls Bar */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-zinc-900/80 backdrop-blur-xl border border-white/10 p-3 rounded-3xl shadow-2xl">
                <Button 
                  onClick={() => setIsMicOn(!isMicOn)}
                  variant={isMicOn ? "secondary" : "destructive"} 
                  size="icon" 
                  className="h-12 w-12 rounded-2xl"
                >
                  {isMicOn ? <Mic className="h-5 w-5" /> : <MicOff className="h-5 w-5" />}
                </Button>
                <Button 
                  onClick={() => setIsCameraOn(!isCameraOn)}
                  variant={isCameraOn ? "secondary" : "destructive"} 
                  size="icon" 
                  className="h-12 w-12 rounded-2xl"
                >
                  {isCameraOn ? <Video className="h-5 w-5" /> : <VideoOff className="h-5 w-5" />}
                </Button>
                <div className="h-6 w-px bg-white/10 mx-2" />
                <Button variant="secondary" size="icon" className="h-12 w-12 rounded-2xl">
                  <Maximize className="h-5 w-5" />
                </Button>
                <Button variant="secondary" size="icon" className="h-12 w-12 rounded-2xl md:hidden">
                  <MessageSquare className="h-5 w-5" />
                </Button>
              </div>
            </>
          )}
        </div>

        {/* Sidebar Info (Large screens only) */}
        <div className="hidden lg:flex w-96 flex-col gap-4">
          <Card className="bg-zinc-900 border-white/5 rounded-3xl overflow-hidden flex-1 flex flex-col text-white">
            <div className="flex border-b border-white/5 p-1">
              <Button 
                onClick={() => setActiveTab("chat")}
                variant="ghost" 
                className={`flex-1 rounded-2xl ${activeTab === "chat" ? "bg-white/10 text-white" : "text-white/40"}`}
              >
                In-Call Chat
              </Button>
              <Button 
                onClick={() => setActiveTab("vitals")}
                variant="ghost" 
                className={`flex-1 rounded-2xl ${activeTab === "vitals" ? "bg-white/10 text-white" : "text-white/40"}`}
              >
                Consultation Notes
              </Button>
            </div>
            
            <CardContent className="flex-1 overflow-y-auto p-4 flex flex-col">
              {activeTab === "chat" ? (
                <div className="flex-1 flex flex-col justify-end gap-4">
                  <div className="bg-white/5 rounded-2xl p-3 max-w-[85%] self-start">
                    <p className="text-xs font-bold text-primary mb-1">{doctor.name}</p>
                    <p className="text-sm">Hello Jane, can you see and hear me clearly?</p>
                  </div>
                  <div className="bg-primary rounded-2xl p-3 max-w-[85%] self-end">
                    <p className="text-sm">Yes, Doctor! Everything is working well on my end.</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div>
                    <h4 className="text-xs font-bold text-white/40 uppercase tracking-widest mb-3">Patient Summary</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm py-2 border-b border-white/5">
                        <span className="text-white/60">Age / Gender</span>
                        <span className="font-bold">28 / Female</span>
                      </div>
                      <div className="flex justify-between text-sm py-2 border-b border-white/5">
                        <span className="text-white/60">Blood Type</span>
                        <span className="font-bold text-primary">A+ Positive</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white/40 uppercase tracking-widest mb-3">Symptoms Reported</h4>
                    <ul className="text-sm space-y-2 list-disc list-inside text-white/80">
                      <li>Occasional chest tightness</li>
                      <li>Rapid heartbeat during light exercise</li>
                      <li>History of mild asthma</li>
                    </ul>
                  </div>
                </div>
              )}
            </CardContent>
            
            <div className="p-4 border-t border-white/5">
              <div className="flex gap-2">
                <input 
                  placeholder="Type a message..." 
                  className="flex-1 bg-white/5 border-none rounded-xl px-4 text-sm focus:ring-1 focus:ring-primary h-10 outline-none"
                />
                <Button size="icon" className="h-10 w-10 bg-primary text-white hover:bg-primary/90 rounded-xl">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}

function Send(props: any) {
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
      <path d="m22 2-7 20-4-9-9-4Z" />
      <path d="M22 2 11 13" />
    </svg>
  );
}
