import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Calendar, Clock, MapPin } from "lucide-react";

export const events = [
  {
    title: "Annual Parish Fundraiser",
    date: "August 24, 2024",
    time: "10:00 AM - 4:00 PM",
    location: "Church Grounds",
    description: "Join us for a day of fun, food, and fellowship to support our church's ministries and projects. All are welcome!",
    image: "https://placehold.co/600x400.png",
    aiHint: "community fundraiser"
  },
  {
    title: "Youth Ministry Kick-off",
    date: "September 1, 2024",
    time: "6:00 PM",
    location: "Parish Hall",
    description: "An exciting start to the new year for our youth group! Games, worship, and planning for the year ahead.",
    image: "https://placehold.co/600x400.png",
    aiHint: "youth group"
  },
  {
    title: "Feast of Our Lady of Fatima",
    date: "October 13, 2024",
    time: "9:00 AM Mass",
    location: "Main Church",
    description: "Celebrate our patron saint's feast day with a special mass and procession. A blessed day for our entire community.",
    image: "https://placehold.co/600x400.png",
    aiHint: "religious festival"
  },
  {
    title: "Advent Retreat",
    date: "December 7, 2024",
    time: "9:00 AM - 1:00 PM",
    location: "St. Joseph's Center",
    description: "Prepare your hearts for Christmas with a morning of prayer, reflection, and spiritual guidance.",
    image: "https://placehold.co/600x400.png",
    aiHint: "spiritual retreat"
  },
];

export default function EventsPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl font-headline">
          Upcoming Events
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground font-body">
          Stay connected with the life of our parish. Find opportunities for worship, fellowship, and service.
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {events.map((event, index) => (
          <Card key={index} className="flex flex-col overflow-hidden shadow-lg transition-transform duration-300 hover:scale-105">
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
                <div className="flex items-center">
                  <MapPin className="mr-2 h-4 w-4 text-primary" />
                  <span>{event.location}</span>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button>Add to Calendar</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
