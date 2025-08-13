
'use client';

import { useState, useMemo, useEffect } from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Phone, User, MapPin, Search, Users } from "lucide-react";
import { Input } from "@/components/ui/input";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { Community } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";

export default function CommunitiesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [communities, setCommunities] = useState<Community[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCommunities = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "communities"));
        const communitiesData = querySnapshot.docs.map(doc => {
          const data = doc.data();
          return {
            id: doc.id,
            Name: data.Name,
            Description: data.Description,
            Location: data.Location,
            Leader: data.Leader,
            Phone: data.Phone,
            icon: Users, // Default icon
            image: `https://placehold.co/600x400.png`,
            aiHint: 'community group',
          }
        }) as Community[];
        setCommunities(communitiesData);
      } catch (error) {
        console.error("Error fetching communities: ", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCommunities();
  }, []);

  const filteredCommunities = useMemo(() => {
    if (!searchTerm) {
      return communities;
    }
    return communities.filter(community =>
      community.Location.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, communities]);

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
        {loading ? (
          Array.from({ length: 3 }).map((_, index) => (
             <Card key={index} className="flex flex-col overflow-hidden shadow-lg">
              <Skeleton className="h-56 w-full" />
              <CardHeader>
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-4 w-5/6" />
              </CardContent>
              <CardFooter>
                 <Skeleton className="h-10 w-28" />
              </CardFooter>
            </Card>
          ))
        ) : (
          filteredCommunities.map((community) => (
            <Card key={community.id} className="flex flex-col overflow-hidden shadow-lg transition-transform duration-300 hover:scale-105">
              <div className="relative h-56 w-full">
                 <Image src={community.image} alt={community.Name} layout="fill" objectFit="cover" data-ai-hint={community.aiHint}/>
              </div>
              <CardHeader className="flex-row items-start gap-4">
                <div className="flex-shrink-0">
                  <span className="inline-flex rounded-lg bg-primary/10 p-3 text-primary">
                    <community.icon className="h-6 w-6" />
                  </span>
                </div>
                <div>
                  <CardTitle className="font-headline text-2xl">{community.Name}</CardTitle>
                  <div className="mt-1 flex items-center text-sm text-muted-foreground">
                      <MapPin className="mr-1.5 h-4 w-4" />
                      {community.Location}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-grow space-y-4">
                <p className="text-muted-foreground font-body">{community.Description}</p>
                {searchTerm && (
                   <div className="rounded-md border bg-muted/50 p-3">
                      <h4 className="font-semibold mb-2 text-sm text-foreground">Community Leader</h4>
                      <div className="space-y-1 text-sm text-muted-foreground">
                          <div className="flex items-center">
                             <User className="mr-2 h-4 w-4" />
                             <span>{community.Leader}</span>
                          </div>
                          <div className="flex items-center">
                             <Phone className="mr-2 h-4 w-4" />
                             <a href={`tel:${community.Phone}`} className="hover:text-primary">{community.Phone}</a>
                          </div>
                      </div>
                  </div>
                )}
              </CardContent>
              <CardFooter>
                <Button variant="outline">Learn More</Button>
              </CardFooter>
            </Card>
          ))
        )}
      </div>
      {filteredCommunities.length === 0 && !loading && (
        <div className="text-center col-span-full py-12">
            <h3 className="text-2xl font-headline">No Communities Found</h3>
            <p className="text-muted-foreground mt-2">Try adjusting your search term.</p>
        </div>
      )}
    </div>
  );
}
