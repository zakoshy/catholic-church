
'use client';

import { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { TeamMember } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from '@/components/ui/skeleton';

export default function TeamPage() {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeamMembers = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "team"));
        const teamData = querySnapshot.docs.map(doc => {
          const data = doc.data();
          const name = data.Name || 'N/A';
          return {
            id: doc.id,
            Name: name,
            Title: data.Title,
            Description: data.Description,
            avatar: name.split(' ').map(n => n[0]).join(''),
            imageUrl: `https://placehold.co/100x100.png`,
            aiHint: 'person portrait',
          }
        }) as TeamMember[];
        setTeamMembers(teamData);
      } catch (error) {
        console.error("Error fetching team members: ", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTeamMembers();
  }, []);

  return (
    <div className="container py-12 md:py-16">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl font-headline">
          Our Parish Team
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground font-body">
          Meet the dedicated clergy and lay staff who serve our community with love and commitment.
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {loading ? (
          Array.from({ length: 3 }).map((_, index) => (
            <Card key={index} className="text-center shadow-lg">
              <CardHeader className="items-center">
                <Skeleton className="h-24 w-24 rounded-full mb-4" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-4 w-5/6" />
              </CardContent>
            </Card>
          ))
        ) : (
          teamMembers.map((member) => (
            <Card key={member.id} className="text-center shadow-lg transition-transform duration-300 hover:scale-105">
              <CardHeader className="items-center">
                <Avatar className="h-24 w-24 mb-4">
                  <AvatarImage src={member.imageUrl} alt={member.Name} data-ai-hint={member.aiHint}/>
                  <AvatarFallback>{member.avatar}</AvatarFallback>
                </Avatar>
                <CardTitle className="font-headline text-2xl">{member.Name}</CardTitle>
                <CardDescription className="text-primary font-body">{member.Title}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground font-body">
                  {member.Description}
                </p>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
