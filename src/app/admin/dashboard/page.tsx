
'use client';

import { useEffect, useState } from 'react';
import { collection, getDocs, addDoc } from 'firebase/firestore';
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
import { PlusCircle, Edit, Trash2, LogOut, Users, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';


export default function AdminDashboard() {
  const router = useRouter();
  const { toast } = useToast();
  const [events, setEvents] = useState<Event[]>([]);
  const [communities, setCommunities] = useState<Community[]>([]);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState({
    events: true,
    communities: true,
    team: true,
    form: false,
  });

  // State for forms
  const [newEvent, setNewEvent] = useState({ Title: '', Description: '', Date: '' });
  const [newCommunity, setNewCommunity] = useState({ Name: '', Location: '', Members: '', Leader: '', Phone: '' });
  const [newTeamMember, setNewTeamMember] = useState({ Name: '', Title: '', Description: '' });
  

  const fetchEvents = async () => {
    setLoading(prev => ({ ...prev, events: true }));
    try {
      const querySnapshot = await getDocs(collection(db, "events"));
      const eventsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Event[];
      setEvents(eventsData);
    } catch (error) {
      console.error("Error fetching events: ", error);
      toast({ title: "Error", description: "Could not fetch events.", variant: "destructive" });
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
        }
      }) as Community[];
      setCommunities(communitiesData);
    } catch (error) {
      console.error("Error fetching communities: ", error);
      toast({ title: "Error", description: "Could not fetch communities.", variant: "destructive" });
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
       toast({ title: "Error", description: "Could not fetch team members.", variant: "destructive" });
    } finally {
      setLoading(prev => ({ ...prev, team: false }));
    }
  };


  useEffect(() => {
    fetchEvents();
    fetchCommunities();
    fetchTeamMembers();
  }, []);

  const handleAddEvent = async () => {
    if (!newEvent.Title || !newEvent.Date || !newEvent.Description) {
      toast({ title: "Validation Error", description: "Please fill all fields for the event.", variant: "destructive" });
      return;
    }
    setLoading(prev => ({...prev, form: true}));
    try {
      await addDoc(collection(db, "events"), newEvent);
      toast({ title: "Success", description: "Event added successfully." });
      setNewEvent({ Title: '', Description: '', Date: '' });
      fetchEvents(); // Refresh list
    } catch (error) {
      console.error("Error adding event: ", error);
      toast({ title: "Error", description: "Could not add event.", variant: "destructive" });
    } finally {
       setLoading(prev => ({...prev, form: false}));
    }
  };
  
  const handleAddCommunity = async () => {
    if (!newCommunity.Name || !newCommunity.Leader || !newCommunity.Location || !newCommunity.Phone) {
        toast({ title: "Validation Error", description: "Please fill all required fields for the community.", variant: "destructive" });
        return;
    }
    setLoading(prev => ({...prev, form: true}));
    try {
        await addDoc(collection(db, "communities"), { ...newCommunity, Members: parseInt(newCommunity.Members, 10) || 0 });
        toast({ title: "Success", description: "Community added successfully." });
        setNewCommunity({ Name: '', Location: '', Members: '', Leader: '', Phone: '' });
        fetchCommunities();
    } catch (error) {
        console.error("Error adding community: ", error);
        toast({ title: "Error", description: "Could not add community.", variant: "destructive" });
    } finally {
        setLoading(prev => ({...prev, form: false}));
    }
  };

  const handleAddTeamMember = async () => {
    if (!newTeamMember.Name || !newTeamMember.Title) {
        toast({ title: "Validation Error", description: "Please fill all fields for the team member.", variant: "destructive" });
        return;
    }
    setLoading(prev => ({...prev, form: true}));
    try {
        await addDoc(collection(db, "team"), newTeamMember);
        toast({ title: "Success", description: "Team member added successfully." });
        setNewTeamMember({ Name: '', Title: '', Description: '' });
        fetchTeamMembers();
    } catch (error) {
        console.error("Error adding team member: ", error);
        toast({ title: "Error", description: "Could not add team member.", variant: "destructive" });
    } finally {
        setLoading(prev => ({...prev, form: false}));
    }
  };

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
              <CardHeader className='flex-row items-center justify-between'>
                <div>
                    <CardTitle>Manage Events</CardTitle>
                    <CardDescription>
                    Add, edit, or remove parish events.
                    </CardDescription>
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button>
                      <PlusCircle className="mr-2 h-4 w-4" /> Add Event
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add New Event</DialogTitle>
                       <DialogDescription>Fill in the details below to add a new event.</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="event-title" className="text-right">Title</Label>
                            <Input id="event-title" value={newEvent.Title} onChange={(e) => setNewEvent({...newEvent, Title: e.target.value})} className="col-span-3" />
                        </div>
                         <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="event-date" className="text-right">Date</Label>
                            <Input id="event-date" type="date" value={newEvent.Date} onChange={(e) => setNewEvent({...newEvent, Date: e.target.value})} className="col-span-3" />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="event-description" className="text-right">Description</Label>
                            <Textarea id="event-description" value={newEvent.Description} onChange={(e) => setNewEvent({...newEvent, Description: e.target.value})} className="col-span-3" />
                        </div>
                    </div>
                    <DialogFooter>
                      <DialogClose asChild>
                        <Button variant="outline">Cancel</Button>
                      </DialogClose>
                      <Button onClick={handleAddEvent} disabled={loading.form}>
                         {loading.form && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Save Event
                      </Button>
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
              <CardHeader className='flex-row items-center justify-between'>
                <div>
                    <CardTitle>Manage Communities</CardTitle>
                    <CardDescription>
                    Update community details and leader information.
                    </CardDescription>
                </div>
                 <Dialog>
                  <DialogTrigger asChild>
                    <Button>
                      <PlusCircle className="mr-2 h-4 w-4" /> Add Community
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add New Community</DialogTitle>
                       <DialogDescription>Fill in the details below to add a new community.</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="comm-name" className="text-right">Name</Label>
                            <Input id="comm-name" value={newCommunity.Name} onChange={(e) => setNewCommunity({...newCommunity, Name: e.target.value})} className="col-span-3" />
                        </div>
                         <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="comm-location" className="text-right">Location</Label>
                            <Input id="comm-location" value={newCommunity.Location} onChange={(e) => setNewCommunity({...newCommunity, Location: e.target.value})} className="col-span-3" />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="comm-members" className="text-right">Members</Label>
                            <Input id="comm-members" type="number" value={newCommunity.Members} onChange={(e) => setNewCommunity({...newCommunity, Members: e.target.value})} className="col-span-3" />
                        </div>
                         <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="comm-leader" className="text-right">Leader</Label>
                            <Input id="comm-leader" value={newCommunity.Leader} onChange={(e) => setNewCommunity({...newCommunity, Leader: e.target.value})} className="col-span-3" />
                        </div>
                         <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="comm-phone" className="text-right">Phone</Label>
                            <Input id="comm-phone" value={newCommunity.Phone} onChange={(e) => setNewCommunity({...newCommunity, Phone: e.target.value})} className="col-span-3" />
                        </div>
                    </div>
                     <DialogFooter>
                      <DialogClose asChild>
                        <Button variant="outline">Cancel</Button>
                      </DialogClose>
                      <Button onClick={handleAddCommunity} disabled={loading.form}>
                         {loading.form && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Save Community
                      </Button>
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
              <CardHeader className='flex-row items-center justify-between'>
                <div>
                  <CardTitle>Manage Team Members</CardTitle>
                  <CardDescription>
                    Add or remove staff and clergy from the team page.
                  </CardDescription>
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button>
                      <PlusCircle className="mr-2 h-4 w-4" /> Add Team Member
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add New Team Member</DialogTitle>
                      <DialogDescription>Fill in the details below to add a new team member.</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="team-name" className="text-right">Name</Label>
                            <Input id="team-name" value={newTeamMember.Name} onChange={(e) => setNewTeamMember({...newTeamMember, Name: e.target.value})} className="col-span-3" />
                        </div>
                         <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="team-title" className="text-right">Title</Label>
                            <Input id="team-title" value={newTeamMember.Title} onChange={(e) => setNewTeamMember({...newTeamMember, Title: e.target.value})} className="col-span-3" />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="team-description" className="text-right">Description</Label>
                            <Textarea id="team-description" value={newTeamMember.Description} onChange={(e) => setNewTeamMember({...newTeamMember, Description: e.target.value})} className="col-span-3" />
                        </div>
                    </div>
                     <DialogFooter>
                       <DialogClose asChild>
                        <Button variant="outline">Cancel</Button>
                      </DialogClose>
                      <Button onClick={handleAddTeamMember} disabled={loading.form}>
                         {loading.form && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Save Member
                      </Button>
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

    