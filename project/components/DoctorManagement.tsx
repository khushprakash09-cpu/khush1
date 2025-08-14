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
import { Textarea } from '@/components/ui/textarea';
import {
  Stethoscope,
  UserPlus,
  Search,
  Edit,
  Trash2,
  Phone,
  Mail,
  MapPin,
  Clock,
  Calendar,
  Star,
  Users,
  Award,
  Globe
} from 'lucide-react';

interface Doctor {
  id: number;
  name: string;
  specialty: string;
  phone: string;
  email: string;
  location: string;
  gender: 'male' | 'female';
  experience: number;
  rating: number;
  consultationFee: number;
  isAvailable: boolean;
  workingHours: {
    start: string;
    end: string;
  };
  workingDays: string[];
  qualifications: string[];
  languages: string[];
  profileImage?: string;
  bio: string;
  patientsToday: number;
  totalPatients: number;
}

interface DoctorManagementProps {
  onNavigate: (page: string) => void;
}

export default function DoctorManagement({ onNavigate }: DoctorManagementProps) {
  const [doctors, setDoctors] = useState<Doctor[]>([
    {
      id: 1,
      name: 'Dr. Sarah Smith',
      specialty: 'Cardiology',
      phone: '(555) 123-4567',
      email: 'sarah.smith@clinic.com',
      location: 'Room 101',
      gender: 'female',
      experience: 12,
      rating: 4.8,
      consultationFee: 150,
      isAvailable: true,
      workingHours: { start: '09:00', end: '17:00' },
      workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      qualifications: ['MD', 'FACC', 'Board Certified Cardiologist'],
      languages: ['English', 'Spanish'],
      bio: 'Experienced cardiologist with expertise in preventive cardiology and heart disease management.',
      patientsToday: 8,
      totalPatients: 1250
    },
    {
      id: 2,
      name: 'Dr. Michael Davis',
      specialty: 'General Medicine',
      phone: '(555) 234-5678',
      email: 'michael.davis@clinic.com',
      location: 'Room 102',
      gender: 'male',
      experience: 8,
      rating: 4.6,
      consultationFee: 120,
      isAvailable: true,
      workingHours: { start: '08:00', end: '16:00' },
      workingDays: ['Monday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      qualifications: ['MD', 'Internal Medicine'],
      languages: ['English'],
      bio: 'General practitioner focused on comprehensive primary care and preventive medicine.',
      patientsToday: 12,
      totalPatients: 980
    },
    {
      id: 3,
      name: 'Dr. Emily Johnson',
      specialty: 'Dermatology',
      phone: '(555) 345-6789',
      email: 'emily.johnson@clinic.com',
      location: 'Room 203',
      gender: 'female',
      experience: 15,
      rating: 4.9,
      consultationFee: 180,
      isAvailable: false,
      workingHours: { start: '10:00', end: '18:00' },
      workingDays: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      qualifications: ['MD', 'Board Certified Dermatologist', 'Dermatopathology Fellowship'],
      languages: ['English', 'French'],
      bio: 'Specialist in medical and cosmetic dermatology with focus on skin cancer prevention.',
      patientsToday: 6,
      totalPatients: 750
    },
    {
      id: 4,
      name: 'Dr. James Wilson',
      specialty: 'Orthopedics',
      phone: '(555) 456-7890',
      email: 'james.wilson@clinic.com',
      location: 'Room 105',
      gender: 'male',
      experience: 20,
      rating: 4.7,
      consultationFee: 200,
      isAvailable: true,
      workingHours: { start: '07:00', end: '15:00' },
      workingDays: ['Monday', 'Tuesday', 'Thursday', 'Friday'],
      qualifications: ['MD', 'Orthopedic Surgery', 'Sports Medicine'],
      languages: ['English', 'German'],
      bio: 'Orthopedic surgeon specializing in sports injuries and joint replacement.',
      patientsToday: 5,
      totalPatients: 1100
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [specialtyFilter, setSpecialtyFilter] = useState('all');
  const [availabilityFilter, setAvailabilityFilter] = useState('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState<Doctor | null>(null);
  const [newDoctor, setNewDoctor] = useState({
    name: '',
    specialty: '',
    phone: '',
    email: '',
    location: '',
    gender: 'male' as const,
    experience: 0,
    consultationFee: 0,
    isAvailable: true,
    workingHours: { start: '09:00', end: '17:00' },
    workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    bio: ''
  });

  const specialties = [...new Set(doctors.map(d => d.specialty))];

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty = specialtyFilter === 'all' || doctor.specialty === specialtyFilter;
    const matchesAvailability = availabilityFilter === 'all' || 
                               (availabilityFilter === 'available' && doctor.isAvailable) ||
                               (availabilityFilter === 'unavailable' && !doctor.isAvailable);
    return matchesSearch && matchesSpecialty && matchesAvailability;
  });

  const addDoctor = () => {
    if (newDoctor.name && newDoctor.specialty && newDoctor.email) {
      const doctorData: Doctor = {
        id: doctors.length + 1,
        ...newDoctor,
        rating: 0,
        qualifications: [],
        languages: ['English'],
        patientsToday: 0,
        totalPatients: 0
      };
      
      setDoctors([...doctors, doctorData]);
      setNewDoctor({
        name: '',
        specialty: '',
        phone: '',
        email: '',
        location: '',
        gender: 'male',
        experience: 0,
        consultationFee: 0,
        isAvailable: true,
        workingHours: { start: '09:00', end: '17:00' },
        workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        bio: ''
      });
      setIsAddDialogOpen(false);
    }
  };

  const updateDoctor = (updatedDoctor: Doctor) => {
    setDoctors(doctors.map(doctor =>
      doctor.id === updatedDoctor.id ? updatedDoctor : doctor
    ));
    setEditingDoctor(null);
  };

  const toggleAvailability = (id: number) => {
    setDoctors(doctors.map(doctor =>
      doctor.id === id ? { ...doctor, isAvailable: !doctor.isAvailable } : doctor
    ));
  };

  const deleteDoctor = (id: number) => {
    setDoctors(doctors.filter(doctor => doctor.id !== id));
  };

  const doctorStats = {
    total: doctors.length,
    available: doctors.filter(d => d.isAvailable).length,
    specialists: new Set(doctors.map(d => d.specialty)).size,
    avgRating: doctors.length > 0 ? (doctors.reduce((sum, d) => sum + d.rating, 0) / doctors.length).toFixed(1) : '0',
    totalPatients: doctors.reduce((sum, d) => sum + d.patientsToday, 0),
    avgExperience: doctors.length > 0 ? Math.round(doctors.reduce((sum, d) => sum + d.experience, 0) / doctors.length) : 0
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">Doctor Management</h1>
          <p className="text-gray-600 mt-2">Manage doctor profiles, schedules, and availability</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 shadow-lg">
              <UserPlus className="w-4 h-4" />
              Add New Doctor
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Doctor</DialogTitle>
              <DialogDescription>
                Add a new doctor to the clinic staff.
              </DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    placeholder="Dr. John Doe"
                    value={newDoctor.name}
                    onChange={(e) => setNewDoctor({ ...newDoctor, name: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="specialty">Specialty *</Label>
                  <Input
                    id="specialty"
                    placeholder="Cardiology, Dermatology, etc."
                    value={newDoctor.specialty}
                    onChange={(e) => setNewDoctor({ ...newDoctor, specialty: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    placeholder="(555) 123-4567"
                    value={newDoctor.phone}
                    onChange={(e) => setNewDoctor({ ...newDoctor, phone: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="doctor@clinic.com"
                    value={newDoctor.email}
                    onChange={(e) => setNewDoctor({ ...newDoctor, email: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Gender</Label>
                  <Select value={newDoctor.gender} onValueChange={(value) => setNewDoctor({ ...newDoctor, gender: value as 'male' | 'female' })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="location">Location/Room</Label>
                  <Input
                    id="location"
                    placeholder="Room 101"
                    value={newDoctor.location}
                    onChange={(e) => setNewDoctor({ ...newDoctor, location: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="experience">Experience (years)</Label>
                  <Input
                    id="experience"
                    type="number"
                    placeholder="5"
                    value={newDoctor.experience}
                    onChange={(e) => setNewDoctor({ ...newDoctor, experience: parseInt(e.target.value) || 0 })}
                  />
                </div>
                <div>
                  <Label htmlFor="consultationFee">Consultation Fee ($)</Label>
                  <Input
                    id="consultationFee"
                    type="number"
                    placeholder="150"
                    value={newDoctor.consultationFee}
                    onChange={(e) => setNewDoctor({ ...newDoctor, consultationFee: parseInt(e.target.value) || 0 })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="startTime">Start Time</Label>
                    <Input
                      id="startTime"
                      type="time"
                      value={newDoctor.workingHours.start}
                      onChange={(e) => setNewDoctor({ 
                        ...newDoctor, 
                        workingHours: { ...newDoctor.workingHours, start: e.target.value }
                      })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="endTime">End Time</Label>
                    <Input
                      id="endTime"
                      type="time"
                      value={newDoctor.workingHours.end}
                      onChange={(e) => setNewDoctor({ 
                        ...newDoctor, 
                        workingHours: { ...newDoctor.workingHours, end: e.target.value }
                      })}
                    />
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch
                    id="available"
                    checked={newDoctor.isAvailable}
                    onCheckedChange={(checked) => setNewDoctor({ ...newDoctor, isAvailable: checked })}
                  />
                  <Label htmlFor="available">Currently Available</Label>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <Label htmlFor="bio">Bio/Description</Label>
                <Textarea
                  id="bio"
                  placeholder="Brief description of the doctor's expertise and background..."
                  value={newDoctor.bio}
                  onChange={(e) => setNewDoctor({ ...newDoctor, bio: e.target.value })}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={addDoctor} className="bg-purple-600 hover:bg-purple-700">
                Add Doctor
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
        <Card className="border-l-4 border-l-purple-500 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Doctors</p>
                <p className="text-3xl font-bold text-purple-600">{doctorStats.total}</p>
              </div>
              <Stethoscope className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-l-4 border-l-green-500 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Available</p>
                <p className="text-3xl font-bold text-green-600">{doctorStats.available}</p>
              </div>
              <Clock className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-l-4 border-l-blue-500 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Specialties</p>
                <p className="text-3xl font-bold text-blue-600">{doctorStats.specialists}</p>
              </div>
              <Award className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-l-4 border-l-orange-500 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Avg Rating</p>
                <p className="text-3xl font-bold text-orange-600">{doctorStats.avgRating}</p>
              </div>
              <Star className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-indigo-500 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Patients Today</p>
                <p className="text-3xl font-bold text-indigo-600">{doctorStats.totalPatients}</p>
              </div>
              <Users className="h-8 w-8 text-indigo-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-teal-500 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Avg Experience</p>
                <p className="text-3xl font-bold text-teal-600">{doctorStats.avgExperience}y</p>
              </div>
              <Calendar className="h-8 w-8 text-teal-600" />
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
                  placeholder="Search by name or specialty..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={specialtyFilter} onValueChange={setSpecialtyFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by specialty" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Specialties</SelectItem>
                {specialties.map((specialty) => (
                  <SelectItem key={specialty} value={specialty}>{specialty}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={availabilityFilter} onValueChange={setAvailabilityFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by availability" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Doctors</SelectItem>
                <SelectItem value="available">Available</SelectItem>
                <SelectItem value="unavailable">Unavailable</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Doctors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredDoctors.map((doctor) => (
          <Card key={doctor.id} className="hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
                    {doctor.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <div>
                    <CardTitle className="text-xl text-gray-900">{doctor.name}</CardTitle>
                    <Badge variant="secondary" className="mt-1 bg-purple-100 text-purple-800">
                      {doctor.specialty}
                    </Badge>
                  </div>
                </div>
                <div className="flex flex-col items-end space-y-2">
                  <Badge variant={doctor.isAvailable ? "default" : "secondary"} className={
                    doctor.isAvailable ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-600"
                  }>
                    {doctor.isAvailable ? 'Available' : 'Unavailable'}
                  </Badge>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-semibold">{doctor.rating}</span>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Phone className="w-4 h-4" />
                    <span>{doctor.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Mail className="w-4 h-4" />
                    <span className="truncate">{doctor.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span>{doctor.location}</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>{doctor.workingHours.start} - {doctor.workingHours.end}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Users className="w-4 h-4" />
                    <span>{doctor.patientsToday} patients today</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Award className="w-4 h-4" />
                    <span>{doctor.experience} years exp.</span>
                  </div>
                </div>
              </div>
              
              <div className="border-t pt-4">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-lg font-bold text-gray-900">${doctor.consultationFee}</span>
                  <span className="text-sm text-gray-500">per consultation</span>
                </div>
                
                <div className="mb-4">
                  <p className="text-sm text-gray-600 line-clamp-2">{doctor.bio}</p>
                </div>

                <div className="flex flex-wrap gap-1 mb-4">
                  {doctor.languages.map((lang) => (
                    <Badge key={lang} variant="outline" className="text-xs">
                      <Globe className="w-3 h-3 mr-1" />
                      {lang}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t">
                <div className="flex items-center space-x-2">
                  <Switch
                    size="sm"
                    checked={doctor.isAvailable}
                    onCheckedChange={() => toggleAvailability(doctor.id)}
                  />
                  <Label className="text-sm">Available</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm" onClick={() => setEditingDoctor(doctor)}>
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => deleteDoctor(doctor.id)} className="hover:bg-red-50 hover:border-red-200">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredDoctors.length === 0 && (
        <div className="text-center py-16">
          <Stethoscope className="mx-auto h-16 w-16 text-gray-300" />
          <h3 className="mt-4 text-xl font-semibold text-gray-900">No doctors found</h3>
          <p className="mt-2 text-gray-600">
            {searchTerm || specialtyFilter !== 'all' ? 'Try adjusting your search criteria.' : 'Add a doctor to get started.'}
          </p>
        </div>
      )}

      {/* Edit Doctor Dialog */}
      {editingDoctor && (
        <Dialog open={!!editingDoctor} onOpenChange={() => setEditingDoctor(null)}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Edit Doctor Profile</DialogTitle>
              <DialogDescription>
                Update doctor information and availability.
              </DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="editName">Full Name</Label>
                  <Input
                    id="editName"
                    value={editingDoctor.name}
                    onChange={(e) => setEditingDoctor({ ...editingDoctor, name: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="editSpecialty">Specialty</Label>
                  <Input
                    id="editSpecialty"
                    value={editingDoctor.specialty}
                    onChange={(e) => setEditingDoctor({ ...editingDoctor, specialty: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="editPhone">Phone Number</Label>
                  <Input
                    id="editPhone"
                    value={editingDoctor.phone}
                    onChange={(e) => setEditingDoctor({ ...editingDoctor, phone: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="editEmail">Email</Label>
                  <Input
                    id="editEmail"
                    type="email"
                    value={editingDoctor.email}
                    onChange={(e) => setEditingDoctor({ ...editingDoctor, email: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="editLocation">Location/Room</Label>
                  <Input
                    id="editLocation"
                    value={editingDoctor.location}
                    onChange={(e) => setEditingDoctor({ ...editingDoctor, location: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="editExperience">Experience (years)</Label>
                  <Input
                    id="editExperience"
                    type="number"
                    value={editingDoctor.experience}
                    onChange={(e) => setEditingDoctor({ ...editingDoctor, experience: parseInt(e.target.value) || 0 })}
                  />
                </div>
                <div>
                  <Label htmlFor="editFee">Consultation Fee ($)</Label>
                  <Input
                    id="editFee"
                    type="number"
                    value={editingDoctor.consultationFee}
                    onChange={(e) => setEditingDoctor({ ...editingDoctor, consultationFee: parseInt(e.target.value) || 0 })}
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <Switch
                    checked={editingDoctor.isAvailable}
                    onCheckedChange={(checked) => setEditingDoctor({ ...editingDoctor, isAvailable: checked })}
                  />
                  <Label>Currently Available</Label>
                </div>
              </div>
            </div>
            <div>
              <Label htmlFor="editBio">Bio/Description</Label>
              <Textarea
                id="editBio"
                value={editingDoctor.bio}
                onChange={(e) => setEditingDoctor({ ...editingDoctor, bio: e.target.value })}
              />
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setEditingDoctor(null)}>
                Cancel
              </Button>
              <Button onClick={() => updateDoctor(editingDoctor)} className="bg-purple-600 hover:bg-purple-700">
                Save Changes
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}