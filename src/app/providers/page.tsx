
"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { doctors, hospitals, Doctor, Hospital } from "@/lib/mock-data";
import { Search, MapPin, Star, Calendar, Filter, User } from "lucide-react";
import Image from "next/image";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

export default function ProvidersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  
  const filteredDoctors = doctors.filter(d => 
    d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.specialty.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <header className="mb-12">
          <h1 className="font-headline text-4xl font-bold mb-4">Find Care</h1>
          <p className="text-muted-foreground text-lg mb-8">Search for top-rated hospitals and specialists near you.</p>
          
          <div className="flex flex-col md:flex-row gap-4 max-w-4xl">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input 
                placeholder="Search by name, specialty, or hospital..." 
                className="pl-10 h-14 rounded-2xl bg-white border-none shadow-sm text-lg"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button className="h-14 px-8 rounded-2xl bg-primary text-lg font-bold">
              <Filter className="h-5 w-5 mr-2" />
              Filters
            </Button>
          </div>
        </header>

        <Tabs defaultValue="doctors" className="space-y-8">
          <TabsList className="bg-white p-1 h-14 rounded-2xl w-full sm:w-fit border shadow-sm">
            <TabsTrigger value="doctors" className="h-full rounded-xl px-8 font-headline font-bold text-lg data-[state=active]:bg-primary data-[state=active]:text-white transition-all">
              Doctors
            </TabsTrigger>
            <TabsTrigger value="hospitals" className="h-full rounded-xl px-8 font-headline font-bold text-lg data-[state=active]:bg-primary data-[state=active]:text-white transition-all">
              Hospitals
            </TabsTrigger>
          </TabsList>

          <TabsContent value="doctors" className="m-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredDoctors.map((doc) => (
                <DoctorCard key={doc.id} doctor={doc} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="hospitals" className="m-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {hospitals.map((hosp) => (
                <HospitalCard key={hosp.id} hospital={hosp} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

function DoctorCard({ doctor }: { doctor: Doctor }) {
  return (
    <Card className="border-none shadow-sm overflow-hidden hover:shadow-md transition-all group bg-white">
      <CardContent className="p-0">
        <div className="relative h-64 overflow-hidden">
          <Image 
            src={doctor.imageUrl} 
            alt={doctor.name} 
            fill 
            className="object-cover group-hover:scale-105 transition-transform duration-500" 
          />
          <div className="absolute top-4 right-4">
            <Badge className="bg-white/90 backdrop-blur-sm text-primary border-none shadow-sm">
              <Star className="h-3 w-3 mr-1 fill-primary text-primary" />
              {doctor.rating}
            </Badge>
          </div>
        </div>
        <div className="p-6">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="font-headline font-bold text-xl">{doctor.name}</h3>
              <p className="text-primary font-medium">{doctor.specialty}</p>
            </div>
            <div className="bg-secondary p-2 rounded-xl text-primary">
              <User className="h-5 w-5" />
            </div>
          </div>
          
          <div className="space-y-3 mb-6">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              {doctor.location}
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              Available: {doctor.availability}
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Badge variant="outline" className="font-normal">{doctor.experience} Experience</Badge>
            </div>
          </div>

          <div className="flex gap-3">
            <Button className="flex-1 rounded-full bg-primary hover:bg-primary/90 font-bold">
              Book Visit
            </Button>
            <Button variant="outline" className="flex-1 rounded-full font-bold">
              View Profile
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function HospitalCard({ hospital }: { hospital: Hospital }) {
  return (
    <Card className="border-none shadow-sm overflow-hidden hover:shadow-md transition-all group bg-white">
      <CardContent className="p-0">
        <div className="relative h-48 overflow-hidden">
          <Image 
            src={hospital.imageUrl} 
            alt={hospital.name} 
            fill 
            className="object-cover group-hover:scale-105 transition-transform duration-500" 
          />
          <Badge className="absolute top-4 left-4 bg-primary text-white border-none">
            {hospital.type}
          </Badge>
        </div>
        <div className="p-6">
          <h3 className="font-headline font-bold text-xl mb-2">{hospital.name}</h3>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
            <MapPin className="h-4 w-4" />
            {hospital.location}
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className={`h-4 w-4 ${i <= Math.floor(hospital.rating) ? 'text-primary fill-primary' : 'text-muted'}`} />
              ))}
              <span className="text-xs font-bold ml-1">{hospital.rating}</span>
            </div>
            <Button variant="ghost" className="text-primary font-bold group">
              View Departments
              <Search className="h-4 w-4 ml-2 group-hover:scale-110 transition-transform" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
