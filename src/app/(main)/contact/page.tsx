
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Mail, MapPin, Phone, Clock, Navigation, Loader2 } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { submitContactForm } from '@/app/actions';

const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Please enter a valid email address.'),
  subject: z.string().min(3, 'Subject must be at least 3 characters.'),
  message: z.string().min(10, 'Message must be at least 10 characters.'),
});

type FormValues = z.infer<typeof formSchema>;

export default function ContactPage() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    const result = await submitContactForm(values);
    setIsLoading(false);

    if (result.success) {
      toast({
        title: 'Message Sent!',
        description: "Thank you for contacting us. We'll be in touch shortly.",
      });
      form.reset();
    } else {
      toast({
        title: 'Error',
        description: result.error || 'Something went wrong. Please try again.',
        variant: 'destructive',
      });
    }
  }

  return (
    <div className="container py-12 md:py-16">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl font-headline">
          Contact Us
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground font-body">
          We're here to help. Reach out to us with any questions or needs.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-5">
        <Card className="shadow-lg lg:col-span-2">
          <CardHeader>
            <CardTitle className="font-headline text-3xl">Send us a Message</CardTitle>
            <CardDescription>Fill out the form below and we will get back to you.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="John Doe" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address</FormLabel>
                      <FormControl>
                        <Input placeholder="you@example.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="subject"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Subject</FormLabel>
                      <FormControl>
                        <Input placeholder="Question about events" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Message</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Your message..." rows={5} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading}>
                  {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {isLoading ? 'Sending...' : 'Send Message'}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
        
        <div className="space-y-8 lg:col-span-3">
          <Card className="shadow-lg">
             <CardHeader>
              <CardTitle className="font-headline text-3xl">Our Information</CardTitle>
              <CardDescription>Find us, call us, or join us for Mass.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-4">
                <MapPin className="h-6 w-6 flex-shrink-0 text-primary mt-1" />
                <div>
                  <h3 className="font-semibold">Address</h3>
                  <p className="text-muted-foreground">123 Faith Avenue, Kongowea, Mombasa, Kenya</p>
                </div>
              </div>
              <Separator />
               <div className="flex items-start gap-4">
                <Phone className="h-6 w-6 flex-shrink-0 text-primary mt-1" />
                <div>
                  <h3 className="font-semibold">Phone</h3>
                  <a href="tel:+254700123456" className="text-muted-foreground hover:text-primary">(254) 700-123-456</a>
                </div>
              </div>
              <Separator />
              <div className="flex items-start gap-4">
                <Mail className="h-6 w-6 flex-shrink-0 text-primary mt-1" />
                <div>
                  <h3 className="font-semibold">Email</h3>
                  <a href="mailto:info@fatimakongowea.org" className="text-muted-foreground hover:text-primary">info@fatimakongowea.org</a>
                </div>
              </div>
              <Separator />
               <div className="flex items-start gap-4">
                <Clock className="h-6 w-6 flex-shrink-0 text-primary mt-1" />
                <div>
                  <h3 className="font-semibold">Mass Times</h3>
                  <p className="text-muted-foreground">Weekdays: 7:00 AM</p>
                   <p className="text-muted-foreground">Sunday: 7:00 AM, 9:00 AM, 11:00 AM</p>
                </div>
              </div>
              <Separator />
              <div className="flex items-start gap-4">
                <Clock className="h-6 w-6 flex-shrink-0 text-primary mt-1" />
                <div>
                  <h3 className="font-semibold">Parish Office Hours</h3>
                  <p className="text-muted-foreground">Monday - Friday: 9:00 AM - 5:00 PM</p>
                  <p className="text-muted-foreground">Saturday: 9:00 AM - 1:00 PM</p>
                  <p className="text-muted-foreground">Sunday: Closed</p>
                </div>
              </div>
            </CardContent>
          </Card>
           <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline text-3xl">Find Us on the Map</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="aspect-video w-full overflow-hidden rounded-lg">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3979.932975928666!2d39.672323315263!3d-4.032159997036279!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x184012975b3b728d%3A0x68b6d8a29a50ef4a!2sOur%20Lady%20of%20Fatima%20Catholic%20Church%2C%20Kongowea!5e0!3m2!1sen!2ske!4v1684487802758!5m2!1sen!2ske"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=Our+Lady+of+Fatima+Kongowea+Catholic+Church,Mombasa"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full"
              >
                <Button className="mt-4 w-full" size="lg">
                  <Navigation className="mr-2 h-5 w-5" />
                  Get Directions
                </Button>
              </a>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
