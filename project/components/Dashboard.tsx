"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Users,
  Calendar,
  Clock,
  UserPlus,
  CalendarPlus,
  Activity,
  Stethoscope,
  AlertCircle,
  TrendingUp,
  CheckCircle2,
  Timer,
  UserCheck
} from 'lucide-react';

interface DashboardProps {
  onNavigate: (page: string) => void;
}

export default function Dashboard({ onNavigate }: DashboardProps) {
  const stats = {
    totalPatients: 45,
    activeQueue: 12,
    todayAppointments: 28,
    availableDoctors: 6,
    completedToday: 33,
    avgWaitTime: 25
  };

  const recentActivity = [
    { id: 1, type: 'queue', message: 'Patient #Q015 added to queue', time: '2 mins ago', priority: 'normal' },
    { id: 2, type: 'appointment', message: 'Appointment scheduled for John Doe', time: '5 mins ago', priority: 'normal' },
    { id: 3, type: 'urgent', message: 'URGENT: Patient #Q016 requires immediate attention', time: '7 mins ago', priority: 'urgent' },
    { id: 4, type: 'completed', message: 'Patient #Q012 completed consultation', time: '8 mins ago', priority: 'normal' },
    { id: 5, type: 'cancelled', message: 'Appointment cancelled for Jane Smith', time: '12 mins ago', priority: 'normal' }
  ];

  const upcomingAppointments = [
    { id: 1, patient: 'Alice Johnson', doctor: 'Dr. Smith', time: '10:30 AM', status: 'confirmed', priority: 'normal' },
    { id: 2, patient: 'Bob Wilson', doctor: 'Dr. Davis', time: '11:00 AM', status: 'waiting', priority: 'urgent' },
    { id: 3, patient: 'Carol Brown', doctor: 'Dr. Johnson', time: '11:30 AM', status: 'confirmed', priority: 'normal' },
    { id: 4, patient: 'David Lee', doctor: 'Dr. Smith', time: '12:00 PM', status: 'confirmed', priority: 'normal' },
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'queue': return <UserPlus className="w-4 h-4 text-blue-500" />;
      case 'appointment': return <Calendar className="w-4 h-4 text-green-500" />;
      case 'completed': return <CheckCircle2 className="w-4 h-4 text-emerald-500" />;
      case 'cancelled': return <AlertCircle className="w-4 h-4 text-red-500" />;
      case 'urgent': return <AlertCircle className="w-4 h-4 text-orange-500" />;
      default: return <Activity className="w-4 h-4 text-gray-500" />;
    }
  };

  const getPriorityBadge = (priority: string) => {
    if (priority === 'urgent') {
      return <Badge variant="destructive" className="text-xs">URGENT</Badge>;
    }
    return null;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome back! Here's what's happening at your clinic today.</p>
        </div>
        <div className="flex gap-3">
          <Button onClick={() => onNavigate('queue')} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700">
            <UserPlus className="w-4 h-4" />
            Add to Queue
          </Button>
          <Button onClick={() => onNavigate('appointments')} variant="outline" className="flex items-center gap-2 border-blue-200 text-blue-600 hover:bg-blue-50">
            <CalendarPlus className="w-4 h-4" />
            New Appointment
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
        <Card className="hover:shadow-lg transition-all duration-200 border-l-4 border-l-blue-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Patients</CardTitle>
            <Users className="h-5 w-5 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">{stats.totalPatients}</div>
            <div className="flex items-center text-xs text-green-600 mt-1">
              <TrendingUp className="w-3 h-3 mr-1" />
              +12% from yesterday
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-all duration-200 border-l-4 border-l-orange-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Queue Length</CardTitle>
            <Clock className="h-5 w-5 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-orange-600">{stats.activeQueue}</div>
            <p className="text-xs text-gray-500 mt-1">Patients waiting</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-all duration-200 border-l-4 border-l-green-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Appointments</CardTitle>
            <Calendar className="h-5 w-5 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">{stats.todayAppointments}</div>
            <p className="text-xs text-gray-500 mt-1">Scheduled today</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-all duration-200 border-l-4 border-l-purple-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Available Doctors</CardTitle>
            <Stethoscope className="h-5 w-5 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-purple-600">{stats.availableDoctors}</div>
            <p className="text-xs text-gray-500 mt-1">Out of 8 total</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-all duration-200 border-l-4 border-l-emerald-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Completed</CardTitle>
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-emerald-600">{stats.completedToday}</div>
            <p className="text-xs text-gray-500 mt-1">Consultations today</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-all duration-200 border-l-4 border-l-indigo-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Avg Wait Time</CardTitle>
            <Timer className="h-5 w-5 text-indigo-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-indigo-600">{stats.avgWaitTime}m</div>
            <p className="text-xs text-gray-500 mt-1">Minutes average</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activity */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Activity className="w-6 h-6 text-blue-600" />
              Recent Activity
            </CardTitle>
            <CardDescription>Latest updates from the clinic</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors border border-gray-100">
                  <div className="flex-shrink-0 mt-1">
                    {getActivityIcon(activity.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-sm font-medium text-gray-900">{activity.message}</p>
                      {getPriorityBadge(activity.priority)}
                    </div>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4" onClick={() => onNavigate('queue')}>
              View All Activity
            </Button>
          </CardContent>
        </Card>

        {/* Upcoming Appointments */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Calendar className="w-6 h-6 text-green-600" />
              Upcoming Appointments
            </CardTitle>
            <CardDescription>Next appointments scheduled</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingAppointments.map((appointment) => (
                <div key={appointment.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-lg hover:shadow-sm transition-all duration-200">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {appointment.patient.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-gray-900">{appointment.patient}</p>
                        {appointment.priority === 'urgent' && (
                          <Badge variant="destructive" className="text-xs">URGENT</Badge>
                        )}
                      </div>
                      <p className="text-sm text-gray-600">with {appointment.doctor}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">{appointment.time}</p>
                    <Badge variant={appointment.status === 'confirmed' ? 'default' : 'secondary'} className="text-xs">
                      {appointment.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4" onClick={() => onNavigate('appointments')}>
              View All Appointments
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-xl">Quick Actions</CardTitle>
          <CardDescription>Common tasks and shortcuts for efficient clinic management</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Button 
              variant="outline" 
              onClick={() => onNavigate('queue')} 
              className="h-24 flex flex-col items-center gap-3 hover:bg-blue-50 hover:border-blue-200 transition-all duration-200"
            >
              <Users className="w-8 h-8 text-blue-600" />
              <span className="font-medium">Manage Queue</span>
            </Button>
            <Button 
              variant="outline" 
              onClick={() => onNavigate('appointments')} 
              className="h-24 flex flex-col items-center gap-3 hover:bg-green-50 hover:border-green-200 transition-all duration-200"
            >
              <Calendar className="w-8 h-8 text-green-600" />
              <span className="font-medium">Appointments</span>
            </Button>
            <Button 
              variant="outline" 
              onClick={() => onNavigate('doctors')} 
              className="h-24 flex flex-col items-center gap-3 hover:bg-purple-50 hover:border-purple-200 transition-all duration-200"
            >
              <Stethoscope className="w-8 h-8 text-purple-600" />
              <span className="font-medium">Doctors</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-24 flex flex-col items-center gap-3 hover:bg-orange-50 hover:border-orange-200 transition-all duration-200"
            >
              <AlertCircle className="w-8 h-8 text-orange-600" />
              <span className="font-medium">Reports</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}