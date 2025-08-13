import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DollarSign, HandHeart, Sparkles } from "lucide-react";

export default function SupportPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl font-headline">
          Support Our Parish
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground font-body">
          Your generosity helps us continue our mission to serve God and our community. Explore the ways you can give back.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-3">
        <Card className="flex flex-col text-center items-center shadow-lg">
          <CardHeader>
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
              <DollarSign className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="font-headline text-3xl">Online Giving</CardTitle>
            <CardDescription className="font-body">
              Make a secure one-time or recurring donation online. Your financial support is vital for our daily operations and ministries.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-grow flex items-end">
            <Button size="lg">Donate Now</Button>
          </CardContent>
        </Card>

        <Card className="flex flex-col text-center items-center shadow-lg">
          <CardHeader>
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
              <HandHeart className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="font-headline text-3xl">Volunteer Your Time</CardTitle>
            <CardDescription className="font-body">
              Share your talents with our community. From liturgical ministries to community outreach, there's a place for you to serve.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-grow flex items-end">
             <Button size="lg">See Opportunities</Button>
          </CardContent>
        </Card>

        <Card className="flex flex-col text-center items-center shadow-lg">
          <CardHeader>
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
              <Sparkles className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="font-headline text-3xl">Offer Prayers</CardTitle>
            <CardDescription className="font-body">
              The most powerful gift you can give is your prayer. Please keep our parish, our clergy, and our community in your prayers.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-grow flex items-end">
             <Button size="lg">Submit a Prayer Request</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
