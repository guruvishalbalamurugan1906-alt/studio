
"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { HeartPulse, Shield, Video, Bot, Users, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden bg-white">
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-secondary text-primary px-4 py-2 rounded-full text-sm font-semibold mb-6">
                <Shield className="h-4 w-4" />
                Trusted by 50,000+ Patients
              </div>
              <h1 className="font-headline text-5xl lg:text-7xl font-bold tracking-tight text-gray-900 mb-6 leading-tight">
                Modern Healthcare, <span className="text-primary italic">Reimagined</span>.
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto lg:mx-0">
                HealConnect brings the world's best doctors to your fingertips. Secure video calls, 
                AI symptom analysis, and seamless booking for a healthier you.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                <Button asChild size="lg" className="h-12 px-8 font-semibold rounded-full shadow-lg hover:shadow-xl transition-all">
                  <Link href="/auth/register">Get Started Today</Link>
                </Button>
                <Button variant="outline" size="lg" className="h-12 px-8 font-semibold rounded-full">
                  Learn How it Works
                </Button>
              </div>
            </div>
            <div className="flex-1 relative">
              <div className="relative w-full aspect-square max-w-lg mx-auto">
                <div className="absolute inset-0 bg-primary/10 rounded-full animate-pulse blur-3xl" />
                <Image 
                  src="https://picsum.photos/seed/tele1/1200/800" 
                  alt="Telehealth Hero" 
                  fill 
                  className="object-cover rounded-3xl shadow-2xl relative z-10"
                  data-ai-hint="telehealth consultation"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-headline text-3xl lg:text-4xl font-bold mb-4">Patient-First Experience</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Everything you need for your healthcare journey in one secure, intuitive platform.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
              icon={Bot} 
              title="AI Symptom Assistant" 
              description="Confused about symptoms? Our GenAI chatbot provides instant suggestions and guides you to the right specialist."
            />
            <FeatureCard 
              icon={Video} 
              title="Video Consultations" 
              description="Connect with your doctor from anywhere. High-definition, secure video calls that feel like being in the office."
            />
            <FeatureCard 
              icon={Shield} 
              title="Secure Records" 
              description="Your data is encrypted and HIPAA compliant. Access your medical history and prescriptions anytime, anywhere."
            />
            <FeatureCard 
              icon={Users} 
              title="Top Specialists" 
              description="Browse a curated directory of verified medical professionals across dozens of specialties."
            />
            <FeatureCard 
              icon={HeartPulse} 
              title="Health Monitoring" 
              description="Integrate with your wearable devices to track vitals and share them directly with your healthcare team."
            />
            <FeatureCard 
              icon={ArrowRight} 
              title="Seamless Booking" 
              description="Skip the phone tag. View live availability and book appointments in seconds."
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <HeartPulse className="h-6 w-6 text-primary" />
            <span className="font-headline text-xl font-bold text-primary">HealConnect</span>
          </div>
          <p className="text-sm text-muted-foreground mb-4">
            &copy; {new Date().getFullYear()} HealConnect Telehealth Systems. All rights reserved.
          </p>
          <div className="flex justify-center gap-6 text-sm">
            <Link href="#" className="hover:text-primary">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary">Terms of Service</Link>
            <Link href="#" className="hover:text-primary">Contact Support</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, description }: { icon: any, title: string, description: string }) {
  return (
    <div className="p-8 bg-white rounded-2xl shadow-sm border border-transparent hover:border-primary/20 hover:shadow-md transition-all group">
      <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
        <Icon className="h-6 w-6 text-primary" />
      </div>
      <h3 className="font-headline text-xl font-bold mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
}
