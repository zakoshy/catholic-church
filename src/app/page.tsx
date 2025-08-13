import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';
import { PersonalizedContent } from '@/components/personalized-content';
import { ArrowRight } from 'lucide-react';

export default function Home() {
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
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="font-body">
              <Link href="/events">
                View Events <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="font-body">
              <Link href="/contact">
                Contact Us
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container">
          <Card className="shadow-lg">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl md:text-4xl font-headline">Find Your Place in Our Parish</CardTitle>
              <CardDescription className="text-md md:text-lg">
                Discover events, communities, and resources tailored just for you. Let our AI guide you to where you can best connect and grow in your faith.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <PersonalizedContent />
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
