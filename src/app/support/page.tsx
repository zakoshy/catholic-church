
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Banknote,
  CreditCard,
  DollarSign,
  HandHeart,
  Landmark,
  Sparkles,
  Wallet,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function SupportPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl font-headline">
          Support Our Parish
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground font-body">
          Your generosity helps us continue our mission to serve God and our
          community. Explore the ways you can give back.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-2">
        <Card className="flex flex-col shadow-lg lg:col-span-2">
          <CardHeader className="text-center items-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
              <DollarSign className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="font-headline text-3xl">
              Online Giving
            </CardTitle>
            <CardDescription className="font-body max-w-xl">
              Make a secure one-time or recurring donation online. Your
              financial support is vital for our daily operations and
              ministries.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-grow flex justify-center items-end">
            <Dialog>
              <DialogTrigger asChild>
                <Button size="lg">Donate Online</Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle className="font-headline text-2xl">
                    Choose Payment Method
                  </DialogTitle>
                  <DialogDescription>
                    Select your preferred way to give and follow the steps.
                  </DialogDescription>
                </DialogHeader>
                <Tabs defaultValue="mpesa" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="mpesa">
                      <Wallet className="mr-2 h-4 w-4" /> M-Pesa
                    </TabsTrigger>
                    <TabsTrigger value="card">
                      <CreditCard className="mr-2 h-4 w-4" /> Card
                    </TabsTrigger>
                    <TabsTrigger value="paypal">
                      <Banknote className="mr-2 h-4 w-4" /> PayPal
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value="mpesa">
                    <div className="space-y-4 py-4">
                      <p className="text-sm text-muted-foreground">
                        Use our Paybill or Till number to give through M-Pesa.
                      </p>
                      <div className="space-y-1">
                        <p>
                          <span className="font-semibold">Paybill: </span>
                          247247
                        </p>
                        <p>
                          <span className="font-semibold">Account: </span>
                          TITHE
                        </p>
                      </div>
                       <div className="space-y-1">
                        <p>
                          <span className="font-semibold">Till Number: </span>
                          123456
                        </p>
                      </div>
                    </div>
                  </TabsContent>
                  <TabsContent value="card">
                     <div className="space-y-4 py-4">
                        <div className="space-y-2">
                           <Label htmlFor="card-name">Name on Card</Label>
                           <Input id="card-name" placeholder="John Doe" />
                        </div>
                         <div className="space-y-2">
                           <Label htmlFor="card-number">Card Number</Label>
                           <Input id="card-number" placeholder="**** **** **** 1234" />
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="expiry">Expiry</Label>
                            <Input id="expiry" placeholder="MM/YY" />
                          </div>
                           <div className="space-y-2">
                            <Label htmlFor="cvc">CVC</Label>
                            <Input id="cvc" placeholder="123" />
                          </div>
                        </div>
                        <Button className="w-full">Donate with Card</Button>
                     </div>
                  </TabsContent>
                  <TabsContent value="paypal">
                     <div className="space-y-4 py-4 text-center">
                        <p className="text-sm text-muted-foreground">Click the button below to be redirected to PayPal to complete your donation.</p>
                        <Button className="w-full">
                           Proceed to PayPal
                        </Button>
                     </div>
                  </TabsContent>
                </Tabs>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardHeader className="items-center text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
              <Landmark className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="font-headline text-3xl">
              Other Ways to Give
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 font-body text-center">
            <div>
              <h3 className="font-semibold text-lg">M-Pesa</h3>
              <p className="text-muted-foreground">Paybill: 247247</p>
              <p className="text-muted-foreground">Account: TITHE</p>
               <p className="text-muted-foreground mt-2">Till No: 123456</p>
            </div>
             <div>
              <h3 className="font-semibold text-lg">Bank Deposit</h3>
              <p className="text-muted-foreground">Bank Name: KCB Bank</p>
               <p className="text-muted-foreground">Account Name: Our Lady of Fatima</p>
              <p className="text-muted-foreground">Account Number: 1234567890</p>
            </div>
          </CardContent>
        </Card>

        <Card className="flex flex-col text-center items-center shadow-lg">
          <CardHeader>
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
              <HandHeart className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="font-headline text-3xl">
              Volunteer Your Time
            </CardTitle>
            <CardDescription className="font-body">
              Share your talents with our community. From liturgical ministries
              to community outreach, there's a place for you to serve.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-grow flex items-end">
            <Button size="lg">See Opportunities</Button>
          </CardContent>
        </Card>

        <Card className="flex flex-col text-center items-center shadow-lg lg:col-span-2">
          <CardHeader>
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
              <Sparkles className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="font-headline text-3xl">
              Offer Prayers
            </CardTitle>
            <CardDescription className="font-body">
              The most powerful gift you can give is your prayer. Please keep
              our parish, our clergy, and our community in your prayers.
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
