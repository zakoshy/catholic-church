import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Users, Music, Heart } from "lucide-react";

const communities = [
  {
    name: "St. Cecilia Choir",
    description: "Lifting our voices in praise and leading the congregation in song during Mass and special events.",
    icon: Music,
    image: "https://placehold.co/600x400.png",
    aiHint: "church choir"
  },
  {
    name: "Catholic Men Association",
    description: "A brotherhood dedicated to spiritual growth, service to the parish, and supporting one another in faith.",
    icon: Users,
    image: "https://placehold.co/600x400.png",
    aiHint: "mens group"
  },
  {
    name: "St. Monica Catholic Women Org",
    description: "A community of women fostering spiritual growth, friendship, and service within the church and beyond.",
    icon: Users,
    image: "https://placehold.co/600x400.png",
    aiHint: "womens group"
  },
  {
    name: "Youth Ministry (CYA)",
    description: "Engaging our young people with faith-filled activities, discussions, and opportunities to serve.",
    icon: Users,
    image: "https://placehold.co/600x400.png",
    aiHint: "youth group meeting"
  },
  {
    name: "Community Service Group",
    description: "Putting our faith into action by serving the needs of the poor and marginalized in our local area.",
    icon: Heart,
    image: "https://placehold.co/600x400.png",
    aiHint: "volunteers working"
  },
   {
    name: "Bible Study Group",
    description: "Deepen your understanding of Sacred Scripture through weekly readings, reflection, and group discussion.",
    icon: Users,
    image: "https://placehold.co/600x400.png",
    aiHint: "bible study"
  },
];

export default function CommunitiesPage() {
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

      <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {communities.map((community, index) => (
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
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-muted-foreground font-body">{community.description}</p>
            </CardContent>
            <CardFooter>
              <Button variant="outline">Learn More</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
