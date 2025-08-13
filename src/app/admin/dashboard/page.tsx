
'use client';

import { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Event, Community, TeamMember } from '@/lib/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PlusCircle, Edit, Trash2, LogOut, Users } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Skeleton } from '@/components/ui/skeleton';

export default function AdminDashboard() {
  const router = useRouter();
  const [events, setEvents] = useState<Event[]>([]);
  const [communities, setCommunities] = useState<Community[]>([]);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState({
    events: true,
    communities: true,
    team: true,
  });

  useEffect(() => {
    const fetchEvents = async () => {
      setLoading(prev => ({ ...prev, events: true }));
      try {
        const querySnapshot = await getDocs(collection(db, "events"));
        const eventsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Event[];
        setEvents(eventsData);
      } catch (error) {
        console.error("Error fetching events: ", error);
      } finally {
        setLoading(prev => ({ ...prev, events: false }));
      }
    };

    const fetchCommunities = async () => {
      setLoading(prev => ({ ...prev, communities: true }));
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
            icon: Users,
            image: '',
            aiHint: '',
          }
        }) as Community[];
        setCommunities(communitiesData);
      } catch (error) {
        console.error("Error fetching communities: ", error);
      } finally {
        setLoading(prev => ({ ...prev, communities: false }));
      }
    };

    const fetchTeamMembers = async () => {
      setLoading(prev => ({ ...prev, team: true }));
      try {
        const querySnapshot = await getDocs(collection(db, "team"));
        const teamData = querySnapshot.docs.map(doc => {
          const data = doc.data();
          return {
             id: doc.id,
            Name: data.Name || 'N/A',
            Title: data.Title,
            Description: data.Description,
            avatar: (data.Name || '').split(' ').map((n:string) => n[0]).join(''),
            imageUrl: '',
            aiHint: '',
          }
        }) as TeamMember[];
        setTeamMembers(teamData);
      } catch (error) {
        console.error("Error fetching team members: ", error);
      } finally {
        setLoading(prev => ({ ...prev, team: false }));
      }
    };

    fetchEvents();
    fetchCommunities();
    fetchTeamMembers();
  }, []);


  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
        <h1 className="text-2xl font-bold font-headline">Admin Dashboard</h1>
        <div className="ml-auto">
          <Button variant="outline" onClick={() => router.push('/')}>
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>
      </header>
      <main className="flex-1 p-4 sm:px-6 sm:py-0">
        <Tabs defaultValue="events">
          <TabsList>
            <TabsTrigger value="events">Events</TabsTrigger>
            <TabsTrigger value="communities">Communities</TabsTrigger>
            <TabsTrigger value="team">Team Members</TabsTrigger>
          </TabsList>
          <TabsContent value="events">
            <Card>
              <CardHeader>
                <CardTitle>Manage Events</CardTitle>
                <CardDescription>
                  Add, edit, or remove parish events.
                </CardDescription>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="ml-auto">
                      <PlusCircle className="mr-2 h-4 w-4" /> Add Event
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add New Event</DialogTitle>
                    </DialogHeader>
                    {/* Add Event Form would go here */}
                    <DialogFooter>
                      <DialogClose asChild>
                        <Button variant="outline">Cancel</Button>
                      </DialogClose>
                      <Button>Save Event</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {loading.events ? (
                      <TableRow>
                        <TableCell colSpan={3} className="h-24 text-center">
                          <Skeleton className="h-8 w-full" />
                        </TableCell>
                      </TableRow>
                    ) : (
                      events.map((event) => (
                        <TableRow key={event.id}>
                          <TableCell>{event.Title}</TableCell>
                          <TableCell>{event.Date}</TableCell>
                          <TableCell className="flex gap-2">
                            <Button variant="outline" size="icon">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="destructive" size="icon">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="communities">
            <Card>
              <CardHeader>
                <CardTitle>Manage Communities</CardTitle>
                <CardDescription>
                  Update community details and leader information.
                </CardDescription>
                 <Dialog>
                  <DialogTrigger asChild>
                    <Button className="ml-auto">
                      <PlusCircle className="mr-2 h-4 w-4" /> Add Community
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add New Community</DialogTitle>
                    </DialogHeader>
                    {/* Add Community Form would go here */}
                     <DialogFooter>
                      <DialogClose asChild>
                        <Button variant="outline">Cancel</Button>
                      </DialogClose>
                      <Button>Save Community</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Leader</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                     {loading.communities ? (
                      <TableRow>
                        <TableCell colSpan={4} className="h-24 text-center">
                           <Skeleton className="h-8 w-full" />
                        </TableCell>
                      </TableRow>
                    ) : (
                      communities.map((community) => (
                        <TableRow key={community.id}>
                          <TableCell>{community.Name}</TableCell>
                          <TableCell>{community.Leader}</TableCell>
                          <TableCell>{community.Location}</TableCell>
                           <TableCell className="flex gap-2">
                            <Button variant="outline" size="icon">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="destructive" size="icon">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="team">
            <Card>
              <CardHeader>
                <CardTitle>Manage Team Members</CardTitle>
                <CardDescription>
                  Add or remove staff and clergy from the team page.
                </CardDescription>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="ml-auto">
                      <PlusCircle className="mr-2 h-4 w-4" /> Add Team Member
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add New Team Member</DialogTitle>
                    </DialogHeader>
                    {/* Add Team Member Form would go here */}
                     <DialogFooter>
                       <DialogClose asChild>
                        <Button variant="outline">Cancel</Button>
                      </DialogClose>
                      <Button>Save Member</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {loading.team ? (
                       <TableRow>
                        <TableCell colSpan={3} className="h-24 text-center">
                           <Skeleton className="h-8 w-full" />
                        </TableCell>
                      </TableRow>
                    ) : (
                      teamMembers.map((member) => (
                        <TableRow key={member.id}>
                          <TableCell>{member.Name}</TableCell>
                          <TableCell>{member.Title}</TableCell>
                          <TableCell className="flex gap-2">
                            <Button variant="outline" size="icon">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="destructive" size="icon">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
