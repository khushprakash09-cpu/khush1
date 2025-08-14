"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Textarea } from '@/components/ui/textarea';
import {
  Calendar as CalendarIcon,
  CalendarPlus,
  Clock,
  User,
  Stethoscope,
  Search,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  Phone,
  AlertTriangle,
  RefreshCw
} from 'lucide-react';
import { format } from 'date-fns';

interface Appointment {
  id: number;
  patientName: string;
  patientPhone: string;
  doctorName: string;
  doctorSpecialty: string;
  date: Date;
  time: string;
  duration: number;
  status: 'scheduled' | 'confirmed' | 'completed' | 'cancelled' | 'no-show' | 'rescheduled';
  notes: string;
  type: 'consultation' | 'follow-up' | 'emergency' | 'routine';
  priority: 'normal' | 'urgent';
}

interface Doctor {
  id: number;
  name: string;
  specialty: string;
  availableSlots: string[];
}

interface AppointmentManagementProps {
  onNavigate: (page: string) => void;
}

export default function AppointmentManagement({ onNavigate }: AppointmentManagementProps) {
  const [appointments, setAppointments] = useState<Appointment[]>([
    {
      id: 1,
      patientName: 'Alice Johnson',
      patientPhone: '(555) 123-4567',
      doctorName: 'Dr. Sarah Smith',
      doctorSpecialty: 'Cardiology',
      date: new Date(2025, 0, 25),
      time: '10:30',
      duration: 30,
      status: 'confirmed',
      notes: 'Regular checkup for heart condition',
      type: 'routine',
      priority: 'normal'
    },
    {
      id: 2,
      patientName: 'Bob Wilson',
      patientPhone: '(555) 234-5678',
      doctorName: 'Dr. Michael Davis',
      doctorSpecialty: 'General Medicine',
      date: new Date(2025, 0, 25),
      time: '11:00',
      duration: 45,
      status: 'scheduled',
      notes: 'Follow-up on blood pressure medication',
      type: 'follow-up',
      priority: 'normal'
    },
    {
      id: 3,
      patientName: 'Carol Brown',
      patientPhone: '(555) 345-6789',
      doctorName: 'Dr. Emily Johnson',
      doctorSpecialty: 'Dermatology',
      date: new Date(2025, 0, 26),
      time: '14:00',
      duration: 30,
      status: 'scheduled',
      notes: 'Skin consultation for rash',
      type: 'consultation',
      priority: 'urgent'
    },
    {
      id: 4,
      patientName: 'David Lee',
      patientPhone: '(555) 456-7890',
      doctorName: 'Dr. Sarah Smith',
      doctorSpecialty: 'Cardiology',
      date: new Date(2025, 0, 27),
      time: '09:30',
      duration: 60,
      status: 'confirmed',
      notes: 'Emergency consultation for chest pain',
      type: 'emergency',
      priority: 'urgent'
    }
  ]);

  const [doctors] = useState<Doctor[]>([
    {
      id: 1,
      name: 'Dr. Sarah Smith',
      specialty: 'Cardiology',
      availableSlots: ['09:00', '09:30', '10:30', '14:00', '15:30']
    },
    {
      id: 2,
      name: 'Dr. Michael Davis',
      specialty: 'General Medicine',
      availableSlots: ['08:30', '11:00', '13:30', '16:00']
    },
    {
      id: 3,
      name: 'Dr. Emily Johnson',
      specialty: 'Dermatology',
      availableSlots: ['10:00', '11:30', '14:00', '15:00']
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState<Date>();
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingAppointment, setEditingAppointment] = useState<Appointment | null>(null);
  const [newAppointment, setNewAppointment] = useState({
    patientName: '',
    patientPhone: '',
    doctorId: '',
    date: undefined as Date | undefined,
    time: '',
    type: 'consultation',
    priority: 'normal',
    notes: ''
  });

  const filteredAppointments = appointments.filter(appointment => {
    const matchesSearch = appointment.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         appointment.doctorName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || appointment.status === statusFilter;
    const matchesType = typeFilter === 'all' || appointment.type === typeFilter;
    const matchesDate = !dateFilter || 
                       format(appointment.date, 'yyyy-MM-dd') === format(dateFilter, 'yyyy-MM-dd');
    return matchesSearch && matchesStatus && matchesType && matchesDate;
  });

  const addAppointment = () => {
    if (newAppointment.patientName && newAppointment.patientPhone && 
        newAppointment.doctorId && newAppointment.date && newAppointment.time) {
      
      const selectedDoctor = doctors.find(d => d.id.toString() === newAppointment.doctorId);
      
      const appointmentData: Appointment = {
        id: appointments.length + 1,
        patientName: newAppointment.patientName,
        patientPhone: newAppointment.patientPhone,
        doctorName: selectedDoctor?.name || '',
        doctorSpecialty: selectedDoctor?.specialty || '',
        date: newAppointment.date,
        time: newAppointment.time,
        duration: newAppointment.type === 'emergency' ? 60 : 30,
        status: 'scheduled',
        notes: newAppointment.notes,
        type: newAppointment.type as Appointment['type'],
        priority: newAppointment.priority as Appointment['priority']
      };
      
      setAppointments([...appointments, appointmentData]);
      setNewAppointment({
        patientName: '',
        patientPhone: '',
        doctorId: '',
        date: undefined,
        time: '',
        type: 'consultation',
        priority: 'normal',
        notes: ''
      });
      setIsAddDialogOpen(false);
    }
  };

  const updateAppointment = (updatedAppointment: Appointment) => {
    setAppointments(appointments.map(appointment =>
      appointment.id === updatedAppointment.id ? updatedAppointment : appointment
    ));
    setEditingAppointment(null);
  };

  const updateAppointmentStatus = (id: number, status: Appointment['status']) => {
    setAppointments(appointments.map(appointment =>
      appointment.id === id ? { ...appointment, status } : appointment
    ));
  };

  const cancelAppointment = (id: number) => {
    updateAppointmentStatus(id, 'cancelled');
  };

  const rescheduleAppointment = (id: number) => {
    const appointment = appointments.find(a => a.id === id);
    if (appointment) {
      setEditingAppointment(appointment);
    }
  };

  const getStatusColor = (status: Appointment['status']) => {
    switch (status) {
      case 'scheduled': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'confirmed': return 'bg-green-100 text-green-800 border-green-300';
      case 'completed': return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'cancelled': return 'bg-red-100 text-red-800 border-red-300';
      case 'no-show': return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'rescheduled': return 'bg-purple-100 text-purple-800 border-purple-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getTypeColor = (type: Appointment['type']) => {
    switch (type) {
      case 'consultation': return 'bg-purple-100 text-purple-800';
      case 'follow-up': return 'bg-blue-100 text-blue-800';
      case 'emergency': return 'bg-red-100 text-red-800';
      case 'routine': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const appointmentStats = {
    scheduled: appointments.filter(a => a.status === 'scheduled').length,
    confirmed: appointments.filter(a => a.status === 'confirmed').length,
    completed: appointments.filter(a => a.status === 'completed').length,
    urgent: appointments.filter(a => a.priority === 'urgent').length,
    total: appointments.length
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">Appointment Management</h1>
          <p className="text-gray-600 mt-2">Schedule, manage, and track patient appointments</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2 bg-green-600 hover:bg-green-700 shadow-lg">
              <CalendarPlus className="w-4 h-4" />
              Schedule Appointment
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Schedule New Appointment</DialogTitle>
              <DialogDescription>
                Book a new appointment for a patient.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="patientName">Patient Name *</Label>
                <Input
                  id="patientName"
                  placeholder="Enter patient name"
                  value={newAppointment.patientName}
                  onChange={(e) => setNewAppointment({ ...newAppointment, patientName: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="patientPhone">Phone Number *</Label>
                <Input
                  id="patientPhone"
                  placeholder="(555) 123-4567"
                  value={newAppointment.patientPhone}
                  onChange={(e) => setNewAppointment({ ...newAppointment, patientPhone: e.target.value })}
                />
              </div>
              <div>
                <Label>Doctor *</Label>
                <Select value={newAppointment.doctorId} onValueChange={(value) => setNewAppointment({ ...newAppointment, doctorId: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select doctor" />
                  </SelectTrigger>
                  <SelectContent>
                    {doctors.map((doctor) => (
                      <SelectItem key={doctor.id} value={doctor.id.toString()}>
                        {doctor.name} - {doctor.specialty}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Date *</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start text-left">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {newAppointment.date ? format(newAppointment.date, 'MMM dd') : 'Select date'}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={newAppointment.date}
                        onSelect={(date) => setNewAppointment({ ...newAppointment, date })}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div>
                  <Label>Time *</Label>
                  <Select value={newAppointment.time} onValueChange={(value) => setNewAppointment({ ...newAppointment, time: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select time" />
                    </SelectTrigger>
                    <SelectContent>
                      {newAppointment.doctorId && 
                        doctors.find(d => d.id.toString() === newAppointment.doctorId)?.availableSlots.map((slot) => (
                          <SelectItem key={slot} value={slot}>{slot}</SelectItem>
                        ))
                      }
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Appointment Type</Label>
                  <Select value={newAppointment.type} onValueChange={(value) => setNewAppointment({ ...newAppointment, type: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="consultation">Consultation</SelectItem>
                      <SelectItem value="follow-up">Follow-up</SelectItem>
                      <SelectItem value="routine">Routine</SelectItem>
                      <SelectItem value="emergency">Emergency</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Priority</Label>
                  <Select value={newAppointment.priority} onValueChange={(value) => setNewAppointment({ ...newAppointment, priority: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="normal">Normal</SelectItem>
                      <SelectItem value="urgent">Urgent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label htmlFor="notes">Notes</Label>
                <Textarea
                  id="notes"
                  placeholder="Additional notes about the appointment..."
                  value={newAppointment.notes}
                  onChange={(e) => setNewAppointment({ ...newAppointment, notes: e.target.value })}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={addAppointment} className="bg-green-600 hover:bg-green-700">
                Schedule Appointment
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <Card className="border-l-4 border-l-blue-500 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Scheduled</p>
                <p className="text-3xl font-bold text-blue-600">{appointmentStats.scheduled}</p>
              </div>
              <Clock className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-l-4 border-l-green-500 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Confirmed</p>
                <p className="text-3xl font-bold text-green-600">{appointmentStats.confirmed}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-l-4 border-l-emerald-500 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Completed</p>
                <p className="text-3xl font-bold text-emerald-600">{appointmentStats.completed}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-emerald-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Urgent</p>
                <p className="text-3xl font-bold text-orange-600">{appointmentStats.urgent}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-l-4 border-l-gray-500 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total</p>
                <p className="text-3xl font-bold text-gray-900">{appointmentStats.total}</p>
              </div>
              <CalendarIcon className="h-8 w-8 text-gray-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="shadow-lg">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search by patient or doctor name..."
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
                <SelectItem value="scheduled">Scheduled</SelectItem>
                <SelectItem value="confirmed">Confirmed</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
                <SelectItem value="no-show">No Show</SelectItem>
                <SelectItem value="rescheduled">Rescheduled</SelectItem>
              </SelectContent>
            </Select>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="consultation">Consultation</SelectItem>
                <SelectItem value="follow-up">Follow-up</SelectItem>
                <SelectItem value="routine">Routine</SelectItem>
                <SelectItem value="emergency">Emergency</SelectItem>
              </SelectContent>
            </Select>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="w-[180px] justify-start text-left">
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {dateFilter ? format(dateFilter, 'MMM dd, yyyy') : 'Filter by date'}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={dateFilter}
                  onSelect={setDateFilter}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
            {dateFilter && (
              <Button variant="outline" onClick={() => setDateFilter(undefined)}>
                Clear Date
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Appointments List */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <CalendarIcon className="w-6 h-6 text-green-600" />
            Appointments
          </CardTitle>
          <CardDescription>Manage patient appointments and schedules</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredAppointments.map((appointment) => (
              <div key={appointment.id} className={`border rounded-lg p-6 hover:shadow-md transition-all duration-200 ${
                appointment.priority === 'urgent' ? 'border-orange-200 bg-orange-50/30' : 'border-gray-200'
              }`}>
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <div className="flex flex-col items-center">
                      <div className={`w-16 h-16 rounded-full flex items-center justify-center font-bold text-lg ${
                        appointment.priority === 'urgent' 
                          ? 'bg-gradient-to-br from-orange-500 to-red-500 text-white' 
                          : 'bg-gradient-to-br from-green-500 to-blue-500 text-white'
                      }`}>
                        <CalendarIcon className="w-8 h-8" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-bold text-xl text-gray-900">{appointment.patientName}</h3>
                        <Badge className={getTypeColor(appointment.type)}>
                          {appointment.type}
                        </Badge>
                        {appointment.priority === 'urgent' && (
                          <Badge variant="destructive" className="flex items-center gap-1">
                            <AlertTriangle className="w-3 h-3" />
                            URGENT
                          </Badge>
                        )}
                      </div>
                      <div className="space-y-2 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4" />
                          <span>{appointment.patientPhone}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Stethoscope className="w-4 h-4" />
                          <span>{appointment.doctorName} - {appointment.doctorSpecialty}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CalendarIcon className="w-4 h-4" />
                          <span>{format(appointment.date, 'MMM dd, yyyy')} at {appointment.time}</span>
                          <span>({appointment.duration} mins)</span>
                        </div>
                        {appointment.notes && (
                          <div className="flex items-start gap-2 mt-3 p-3 bg-gray-50 rounded-lg">
                            <span className="text-xs font-medium text-gray-700">Notes:</span>
                            <span className="text-xs text-gray-600">{appointment.notes}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Badge className={`${getStatusColor(appointment.status)} px-3 py-1`}>
                      {appointment.status.replace('-', ' ').toUpperCase()}
                    </Badge>
                    <Select
                      value={appointment.status}
                      onValueChange={(value) => updateAppointmentStatus(appointment.id, value as Appointment['status'])}
                    >
                      <SelectTrigger className="w-[140px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="scheduled">Scheduled</SelectItem>
                        <SelectItem value="confirmed">Confirmed</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                        <SelectItem value="cancelled">Cancelled</SelectItem>
                        <SelectItem value="no-show">No Show</SelectItem>
                        <SelectItem value="rescheduled">Rescheduled</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button variant="outline" size="sm" onClick={() => rescheduleAppointment(appointment.id)}>
                      <RefreshCw className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => setEditingAppointment(appointment)}>
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => cancelAppointment(appointment.id)} className="hover:bg-red-50 hover:border-red-200">
                      <XCircle className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {filteredAppointments.length === 0 && (
            <div className="text-center py-12">
              <CalendarIcon className="mx-auto h-16 w-16 text-gray-300" />
              <h3 className="mt-4 text-lg font-semibold text-gray-900">No appointments found</h3>
              <p className="mt-2 text-gray-600">
                {searchTerm || dateFilter ? 'Try adjusting your search criteria.' : 'Schedule an appointment to get started.'}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Edit Appointment Dialog */}
      {editingAppointment && (
        <Dialog open={!!editingAppointment} onOpenChange={() => setEditingAppointment(null)}>
          <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Edit Appointment</DialogTitle>
              <DialogDescription>
                Update appointment details and reschedule if needed.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Patient Name</Label>
                <Input
                  value={editingAppointment.patientName}
                  onChange={(e) => setEditingAppointment({ ...editingAppointment, patientName: e.target.value })}
                />
              </div>
              <div>
                <Label>Phone Number</Label>
                <Input
                  value={editingAppointment.patientPhone}
                  onChange={(e) => setEditingAppointment({ ...editingAppointment, patientPhone: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start text-left">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {format(editingAppointment.date, 'MMM dd')}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={editingAppointment.date}
                        onSelect={(date) => date && setEditingAppointment({ ...editingAppointment, date })}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div>
                  <Label>Time</Label>
                  <Select value={editingAppointment.time} onValueChange={(value) => setEditingAppointment({ ...editingAppointment, time: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {doctors.find(d => d.name === editingAppointment.doctorName)?.availableSlots.map((slot) => (
                        <SelectItem key={slot} value={slot}>{slot}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label>Notes</Label>
                <Textarea
                  value={editingAppointment.notes}
                  onChange={(e) => setEditingAppointment({ ...editingAppointment, notes: e.target.value })}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setEditingAppointment(null)}>
                Cancel
              </Button>
              <Button onClick={() => updateAppointment(editingAppointment)} className="bg-green-600 hover:bg-green-700">
                Save Changes
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}