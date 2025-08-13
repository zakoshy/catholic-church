
'use client';

import { useEffect, useState } from 'react';
import { collection, getDocs, limit, query } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Event } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Calendar, Clock, MapPin, Church, HandHeart, BookOpen } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';


export default function Home() {
  const [upcomingEvents, setUpcomingEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUpcomingEvents = async () => {
      try {
        const q = query(collection(db, "events"), limit(3));
        const querySnapshot = await getDocs(q);
        const eventsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Event[];
        setUpcomingEvents(eventsData);
      } catch (error) {
        console.error("Error fetching upcoming events: ", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUpcomingEvents();
  }, []);

  return (
    <div className="flex flex-col">
      <section className="relative h-[60vh] min-h-[400px] w-full">
        <Image
          src="https://placehold.co/1600x900.png"
          alt="Our Lady of Fatima Church"
          layout="fill"
          objectFit="cover"
          className="z-0"
          data-ai-hint="church interior"
        />
        <div className="absolute inset-0 bg-primary/60" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-primary-foreground">
          <h1 className="text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl font-headline">
            Our Lady of Fatima Kongowea
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl font-body">
            Welcome to our vibrant faith community.
          </p>
        </div>
      </section>

      <section className="bg-background py-16 md:py-24">
        <div className="container grid grid-cols-1 gap-12 md:grid-cols-2 lg:gap-16">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold font-headline text-primary">Our Mission</h2>
            <p className="text-muted-foreground font-body">
              To be a welcoming Catholic community of disciples, formed by the Gospel, and sent to make Christ known, loved, and served.
            </p>
          </div>
          <div className="space-y-4">
            <h2 className="text-3xl font-bold font-headline text-primary">Our Vision</h2>
            <p className="text-muted-foreground font-body">
              To be a beacon of faith, hope, and love, deeply rooted in the Eucharist, and committed to serving the needs of our parish and the wider community.
            </p>
          </div>
        </div>
      </section>
      
      <section className="bg-secondary/50 py-16 md:py-24">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="text-3xl md:text-4xl font-headline">Mass Schedule</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground font-body">
              Join us for worship and prayer.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <Card className="text-center">
              <CardHeader>
                <CardTitle className="font-headline">Weekdays</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">7:00 AM</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <CardTitle className="font-headline">Saturday</CardTitle>
              </CardHeader>
              <CardContent>
                 <p className="text-2xl font-bold">7:00 AM</p>
                 <p className="text-muted-foreground">(Morning Mass)</p>
              </CardContent>
            </Card>
            <Card className="text-center">
               <CardHeader>
                <CardTitle className="font-headline">Sunday</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">7:00 AM, 9:00 AM, 11:00 AM</p>
                 <p className="text-muted-foreground">(English & Swahili)</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="text-3xl md:text-4xl font-headline">Upcoming Events</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground font-body">
              Get involved in the life of our parish.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
             {loading ? (
                Array.from({ length: 3 }).map((_, index) => (
                  <Card key={index} className="flex flex-col overflow-hidden shadow-lg">
                    <Skeleton className="h-56 w-full" />
                    <CardHeader>
                      <Skeleton className="h-8 w-3/4" />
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
                upcomingEvents.map((event) => (
                  <Card key={event.id} className="flex flex-col overflow-hidden shadow-lg transition-transform duration-300 hover:scale-105">
                    <div className="relative h-56 w-full">
                      <Image src={event.image} alt={event.title} layout="fill" objectFit="cover" data-ai-hint={event.aiHint} />
                    </div>
                    <CardHeader>
                      <CardTitle className="font-headline text-2xl">{event.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <p className="text-muted-foreground font-body mb-4">{event.description}</p>
                       <div className="space-y-2 text-sm text-foreground">
                        <div className="flex items-center">
                          <Calendar className="mr-2 h-4 w-4 text-primary" />
                          <span>{event.date}</span>
                        </div>
                        <div className="flex items-center">
                          <Clock className="mr-2 h-4 w-4 text-primary" />
                          <span>{event.time}</span>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button asChild variant="outline">
                        <Link href="/events">
                          Learn More
                        </Link>
                      </Button>
                    </CardFooter>
                  </Card>
                ))
              )}
          </div>
           <div className="mt-12 text-center">
            <Button asChild size="lg">
              <Link href="/events">
                View All Events <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      
      <section className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="container text-center">
           <BookOpen className="mx-auto h-12 w-12 text-primary-foreground" />
           <h2 className="mt-6 text-3xl font-bold font-headline">Verse of the Day</h2>
           <blockquote className="mt-4 text-2xl font-light font-body italic">
             <p>"For where two or three are gathered in my name, there am I among them."</p>
           </blockquote>
           <cite className="mt-4 block text-lg font-semibold not-italic">Matthew 18:20</cite>
        </div>
      </section>

    </div>
  );
}
