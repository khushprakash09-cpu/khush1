"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
  Users,
  UserPlus,
  Clock,
  CheckCircle,
  XCircle,
  Edit,
  Trash2,
  Search,
  AlertTriangle,
  ArrowUp,
  Timer,
  User
} from 'lucide-react';

interface Patient {
  id: number;
  queueNumber: string;
  name: string;
  phone: string;
  reason: string;
  status: 'waiting' | 'with-doctor' | 'completed' | 'cancelled';
  priority: 'normal' | 'urgent';
  arrivalTime: string;
  estimatedTime: string;
}

interface QueueManagementProps {
  onNavigate: (page: string) => void;
}

export default function QueueManagement({ onNavigate }: QueueManagementProps) {
  const [patients, setPatients] = useState<Patient[]>([
    {
      id: 1,
      queueNumber: 'Q001',
      name: 'John Doe',
      phone: '(555) 123-4567',
      reason: 'General Checkup',
      status: 'with-doctor',
      priority: 'normal',
      arrivalTime: '09:00 AM',
      estimatedTime: '10:30 AM'
    },
    {
      id: 2,
      queueNumber: 'Q002',
      name: 'Jane Smith',
      phone: '(555) 234-5678',
      reason: 'Follow-up',
      status: 'waiting',
      priority: 'urgent',
      arrivalTime: '09:15 AM',
      estimatedTime: '11:00 AM'
    },
    {
      id: 3,
      queueNumber: 'Q003',
      name: 'Bob Johnson',
      phone: '(555) 345-6789',
      reason: 'Consultation',
      status: 'waiting',
      priority: 'normal',
      arrivalTime: '09:30 AM',
      estimatedTime: '11:30 AM'
    },
    {
      id: 4,
      queueNumber: 'Q004',
      name: 'Alice Brown',
      phone: '(555) 456-7890',
      reason: 'Emergency Check',
      status: 'waiting',
      priority: 'urgent',
      arrivalTime: '09:45 AM',
      estimatedTime: '10:15 AM'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newPatient, setNewPatient] = useState({
    name: '',
    phone: '',
    reason: '',
    priority: 'normal' as 'normal' | 'urgent'
  });

  const filteredPatients = patients.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         patient.queueNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || patient.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || patient.priority === priorityFilter;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  // Sort patients: urgent first, then by queue number
  const sortedPatients = [...filteredPatients].sort((a, b) => {
    if (a.priority === 'urgent' && b.priority === 'normal') return -1;
    if (a.priority === 'normal' && b.priority === 'urgent') return 1;
    return a.queueNumber.localeCompare(b.queueNumber);
  });

  const generateQueueNumber = () => {
    const nextNumber = (patients.length + 1).toString().padStart(3, '0');
    return `Q${nextNumber}`;
  };

  const addPatient = () => {
    if (newPatient.name && newPatient.phone) {
      const newPatientData: Patient = {
        id: patients.length + 1,
        queueNumber: generateQueueNumber(),
        name: newPatient.name,
        phone: newPatient.phone,
        reason: newPatient.reason || 'General',
        status: 'waiting',
        priority: newPatient.priority,
        arrivalTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        estimatedTime: new Date(Date.now() + (newPatient.priority === 'urgent' ? 30 : 90) * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setPatients([...patients, newPatientData]);
      setNewPatient({ name: '', phone: '', reason: '', priority: 'normal' });
      setIsAddDialogOpen(false);
    }
  };

  const updatePatientStatus = (id: number, status: Patient['status']) => {
    setPatients(patients.map(patient =>
      patient.id === id ? { ...patient, status } : patient
    ));
  };

  const updatePatientPriority = (id: number, priority: Patient['priority']) => {
    setPatients(patients.map(patient =>
      patient.id === id ? { ...patient, priority } : patient
    ));
  };

  const removePatient = (id: number) => {
    setPatients(patients.filter(patient => patient.id !== id));
  };

  const getStatusColor = (status: Patient['status']) => {
    switch (status) {
      case 'waiting': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'with-doctor': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'completed': return 'bg-green-100 text-green-800 border-green-300';
      case 'cancelled': return 'bg-red-100 text-red-800 border-red-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getStatusIcon = (status: Patient['status']) => {
    switch (status) {
      case 'waiting': return <Clock className="w-4 h-4" />;
      case 'with-doctor': return <User className="w-4 h-4" />;
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      case 'cancelled': return <XCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const queueStats = {
    waiting: patients.filter(p => p.status === 'waiting').length,
    urgent: patients.filter(p => p.priority === 'urgent' && p.status === 'waiting').length,
    withDoctor: patients.filter(p => p.status === 'with-doctor').length,
    completed: patients.filter(p => p.status === 'completed').length,
    total: patients.length
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">Queue Management</h1>
          <p className="text-gray-600 mt-2">Manage patient queue and track wait times efficiently</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 shadow-lg">
              <UserPlus className="w-4 h-4" />
              Add Patient to Queue
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Patient to Queue</DialogTitle>
              <DialogDescription>
                Enter patient details to add them to the waiting queue.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Patient Name *</Label>
                <Input
                  id="name"
                  placeholder="Enter full name"
                  value={newPatient.name}
                  onChange={(e) => setNewPatient({ ...newPatient, name: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  placeholder="(555) 123-4567"
                  value={newPatient.phone}
                  onChange={(e) => setNewPatient({ ...newPatient, phone: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="reason">Reason for Visit</Label>
                <Input
                  id="reason"
                  placeholder="General checkup, consultation, etc."
                  value={newPatient.reason}
                  onChange={(e) => setNewPatient({ ...newPatient, reason: e.target.value })}
                />
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  id="priority"
                  checked={newPatient.priority === 'urgent'}
                  onCheckedChange={(checked) => setNewPatient({ ...newPatient, priority: checked ? 'urgent' : 'normal' })}
                />
                <Label htmlFor="priority" className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-orange-500" />
                  Mark as Urgent
                </Label>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={addPatient} className="bg-blue-600 hover:bg-blue-700">
                Add to Queue
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <Card className="border-l-4 border-l-yellow-500 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Waiting</p>
                <p className="text-3xl font-bold text-yellow-600">{queueStats.waiting}</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-l-4 border-l-orange-500 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Urgent Cases</p>
                <p className="text-3xl font-bold text-orange-600">{queueStats.urgent}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-l-4 border-l-blue-500 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">With Doctor</p>
                <p className="text-3xl font-bold text-blue-600">{queueStats.withDoctor}</p>
              </div>
              <Users className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-l-4 border-l-green-500 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Completed</p>
                <p className="text-3xl font-bold text-green-600">{queueStats.completed}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-l-4 border-l-gray-500 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Today</p>
                <p className="text-3xl font-bold text-gray-900">{queueStats.total}</p>
              </div>
              <Users className="h-8 w-8 text-gray-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card className="shadow-lg">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search by name or queue number..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="waiting">Waiting</SelectItem>
                <SelectItem value="with-doctor">With Doctor</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priority</SelectItem>
                <SelectItem value="urgent">Urgent</SelectItem>
                <SelectItem value="normal">Normal</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Patient Queue */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <Users className="w-6 h-6 text-blue-600" />
            Patient Queue
          </CardTitle>
          <CardDescription>Current patients and their status (Urgent cases shown first)</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {sortedPatients.map((patient, index) => (
              <div key={patient.id} className={`border rounded-lg p-6 hover:shadow-md transition-all duration-200 ${
                patient.priority === 'urgent' ? 'border-orange-200 bg-orange-50/30' : 'border-gray-200'
              }`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex flex-col items-center">
                      <div className={`w-16 h-16 rounded-full flex items-center justify-center font-bold text-lg ${
                        patient.priority === 'urgent' 
                          ? 'bg-gradient-to-br from-orange-500 to-red-500 text-white' 
                          : 'bg-gradient-to-br from-blue-500 to-indigo-500 text-white'
                      }`}>
                        {patient.queueNumber}
                      </div>
                      {patient.priority === 'urgent' && (
                        <Badge variant="destructive" className="text-xs mt-1 flex items-center gap-1">
                          <ArrowUp className="w-3 h-3" />
                          URGENT
                        </Badge>
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-bold text-xl text-gray-900">{patient.name}</h3>
                        {index === 0 && patient.status === 'waiting' && (
                          <Badge className="bg-green-100 text-green-800">NEXT</Badge>
                        )}
                      </div>
                      <div className="space-y-2 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">Phone:</span>
                          <span>{patient.phone}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">Reason:</span>
                          <span>{patient.reason}</span>
                        </div>
                        <div className="flex items-center gap-4 mt-3">
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span>Arrived: {patient.arrivalTime}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Timer className="w-4 h-4" />
                            <span>Est. Time: {patient.estimatedTime}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Badge className={`${getStatusColor(patient.status)} flex items-center gap-1 px-3 py-1`}>
                      {getStatusIcon(patient.status)}
                      {patient.status.replace('-', ' ').toUpperCase()}
                    </Badge>
                    <Select
                      value={patient.status}
                      onValueChange={(value) => updatePatientStatus(patient.id, value as Patient['status'])}
                    >
                      <SelectTrigger className="w-[140px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="waiting">Waiting</SelectItem>
                        <SelectItem value="with-doctor">With Doctor</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                        <SelectItem value="cancelled">Cancelled</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => updatePatientPriority(patient.id, patient.priority === 'urgent' ? 'normal' : 'urgent')}
                      className={patient.priority === 'urgent' ? 'border-orange-300 text-orange-600' : ''}
                    >
                      <AlertTriangle className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => removePatient(patient.id)} className="hover:bg-red-50 hover:border-red-200">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {sortedPatients.length === 0 && (
            <div className="text-center py-12">
              <Users className="mx-auto h-16 w-16 text-gray-300" />
              <h3 className="mt-4 text-lg font-semibold text-gray-900">No patients found</h3>
              <p className="mt-2 text-gray-600">
                {searchTerm ? 'Try adjusting your search criteria.' : 'Add a patient to get started.'}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}