import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const teamMembers = [
  {
    name: "Fr. John Doe",
    role: "Parish Priest",
    avatar: "JD",
    imageUrl: "https://placehold.co/100x100.png",
    aiHint: "priest portrait"
  },
  {
    name: "Fr. Peter Pan",
    role: "Assistant Priest",
    avatar: "PP",
    imageUrl: "https://placehold.co/100x100.png",
    aiHint: "priest smiling"
  },
  {
    name: "Jane Smith",
    role: "Parish Secretary",
    avatar: "JS",
    imageUrl: "https://placehold.co/100x100.png",
    aiHint: "woman portrait"
  },
  {
    name: "Michael Brown",
    role: "Youth Coordinator",
    avatar: "MB",
    imageUrl: "https://placehold.co/100x100.png",
    aiHint: "man portrait"
  },
  {
    name: "Emily White",
    role: "Music Director",
    avatar: "EW",
    imageUrl: "https://placehold.co/100x100.png",
    aiHint: "woman professional"
  },
  {
    name: "David Green",
    role: "Finance Committee Chair",
    avatar: "DG",
    imageUrl: "https://placehold.co/100x100.png",
    aiHint: "man professional"
  },
];

export default function TeamPage() {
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
        {teamMembers.map((member, index) => (
          <Card key={index} className="text-center shadow-lg transition-transform duration-300 hover:scale-105">
            <CardHeader className="items-center">
              <Avatar className="h-24 w-24 mb-4">
                <AvatarImage src={member.imageUrl} alt={member.name} data-ai-hint={member.aiHint}/>
                <AvatarFallback>{member.avatar}</AvatarFallback>
              </Avatar>
              <CardTitle className="font-headline text-2xl">{member.name}</CardTitle>
              <CardDescription className="text-primary font-body">{member.role}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground font-body">
                Further details about {member.name}'s background and service to the parish can be shared here.
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
