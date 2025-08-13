'use client';

import { useState, useMemo } from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Users, Music, Heart, Phone, User, MapPin, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

const communities = [
  {
    name: "St. Cecilia Choir",
    description: "Lifting our voices in praise and leading the congregation in song during Mass and special events.",
    icon: Music,
    image: "https://placehold.co/600x400.png",
    aiHint: "church choir",
    locality: "Kongowea",
    leaderName: "Emily White",
    leaderPhone: "(254) 701-111-111",
  },
  {
    name: "Catholic Men Association",
    description: "A brotherhood dedicated to spiritual growth, service to the parish, and supporting one another in faith.",
    icon: Users,
    image: "https://placehold.co/600x400.png",
    aiHint: "mens group",
    locality: "Nyali",
    leaderName: "David Green",
    leaderPhone: "(254) 702-222-222",
  },
  {
    name: "St. Monica Catholic Women Org",
    description: "A community of women fostering spiritual growth, friendship, and service within the church and beyond.",
    icon: Users,
    image: "https://placehold.co/600x400.png",
    aiHint: "womens group",
    locality: "Kisauni",
    leaderName: "Jane Smith",
    leaderPhone: "(254) 703-333-333",
  },
  {
    name: "Youth Ministry (CYA)",
    description: "Engaging our young people with faith-filled activities, discussions, and opportunities to serve.",
    icon: Users,
    image: "https://placehold.co/600x400.png",
    aiHint: "youth group meeting",
    locality: "Kongowea",
    leaderName: "Michael Brown",
    leaderPhone: "(254) 704-444-444",
  },
  {
    name: "Community Service Group",
    description: "Putting our faith into action by serving the needs of the poor and marginalized in our local area.",
    icon: Heart,
    image: "https://placehold.co/600x400.png",
    aiHint: "volunteers working",
    locality: "Tudor",
    leaderName: "Peter Jones",
    leaderPhone: "(254) 705-555-555",
  },
   {
    name: "Bible Study Group",
    description: "Deepen your understanding of Sacred Scripture through weekly readings, reflection, and group discussion.",
    icon: Users,
    image: "https://placehold.co/600x400.png",
    aiHint: "bible study",
    locality: "Bamburi",
    leaderName: "Mary Anne",
    leaderPhone: "(254) 706-666-666",
  },
];

export default function CommunitiesPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCommunities = useMemo(() => {
    if (!searchTerm) {
      return communities;
    }
    return communities.filter(community =>
      community.locality.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <div className="container py-12 md:py-16">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl font-headline">
          Parish Communities
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground font-body">
          Find your family within our family. Our groups and ministries are the heart of our parish life.
        </p>
      </div>

      <div className="mb-12 flex justify-center">
        <div className="relative w-full max-w-lg">
          <Input
            type="text"
            placeholder="Search by locality (e.g., Kongowea, Nyali)..."
            className="pl-10 text-base"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
        </div>
      </div>

      <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {filteredCommunities.map((community, index) => (
          <Card key={index} className="flex flex-col overflow-hidden shadow-lg transition-transform duration-300 hover:scale-105">
            <div className="relative h-56 w-full">
               <Image src={community.image} alt={community.name} layout="fill" objectFit="cover" data-ai-hint={community.aiHint}/>
            </div>
            <CardHeader className="flex-row items-start gap-4">
              <div className="flex-shrink-0">
                <span className="inline-flex rounded-lg bg-primary/10 p-3 text-primary">
                  <community.icon className="h-6 w-6" />
                </span>
              </div>
              <div>
                <CardTitle className="font-headline text-2xl">{community.name}</CardTitle>
                <div className="mt-1 flex items-center text-sm text-muted-foreground">
                    <MapPin className="mr-1.5 h-4 w-4" />
                    {community.locality}
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
              <p className="text-muted-foreground font-body">{community.description}</p>
              {searchTerm && (
                 <div className="rounded-md border bg-muted/50 p-3">
                    <h4 className="font-semibold mb-2 text-sm text-foreground">Community Leader</h4>
                    <div className="space-y-1 text-sm text-muted-foreground">
                        <div className="flex items-center">
                           <User className="mr-2 h-4 w-4" />
                           <span>{community.leaderName}</span>
                        </div>
                        <div className="flex items-center">
                           <Phone className="mr-2 h-4 w-4" />
                           <a href={`tel:${community.leaderPhone}`} className="hover:text-primary">{community.leaderPhone}</a>
                        </div>
                    </div>
                </div>
              )}
            </CardContent>
            <CardFooter>
              <Button variant="outline">Learn More</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
      {filteredCommunities.length === 0 && (
        <div className="text-center col-span-full py-12">
            <h3 className="text-2xl font-headline">No Communities Found</h3>
            <p className="text-muted-foreground mt-2">Try adjusting your search term.</p>
        </div>
      )}
    </div>
  );
}
