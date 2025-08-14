"use client";

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  LayoutDashboard,
  Users,
  Calendar,
  Stethoscope,
  Settings,
  LogOut,
  Bell,
  Menu,
  X,
  Building2,
  Activity
} from 'lucide-react';
import { useState } from 'react';

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

export default function Sidebar({ currentPage, onNavigate, onLogout }: SidebarProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, notifications: 0 },
    { id: 'queue', label: 'Queue Management', icon: Users, notifications: 12 },
    { id: 'appointments', label: 'Appointments', icon: Calendar, notifications: 3 },
    { id: 'doctors', label: 'Doctor Management', icon: Stethoscope, notifications: 0 },
  ];

  const MenuItem = ({ item }: { item: typeof menuItems[0] }) => (
    <Button
      variant={currentPage === item.id ? 'default' : 'ghost'}
      className={`w-full justify-start gap-3 h-14 text-left transition-all duration-200 ${
        currentPage === item.id 
          ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg hover:from-blue-700 hover:to-indigo-700' 
          : 'text-gray-700 hover:bg-blue-50 hover:text-blue-700'
      }`}
      onClick={() => {
        onNavigate(item.id);
        setIsMobileOpen(false);
      }}
    >
      <item.icon className="w-5 h-5" />
      <span className="font-medium">{item.label}</span>
      {item.notifications > 0 && (
        <Badge variant="destructive" className="ml-auto text-xs">
          {item.notifications}
        </Badge>
      )}
    </Button>
  );

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsMobileOpen(true)}
          className="bg-white/90 backdrop-blur-sm shadow-lg border-gray-200"
        >
          <Menu className="w-4 h-4" />
        </Button>
      </div>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-50 w-80 bg-white border-r border-gray-200 
        transform transition-transform duration-300 ease-in-out shadow-xl lg:shadow-none
        ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Building2 className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                    ClinicDesk
                  </h2>
                  <p className="text-sm text-gray-600">Front Desk Pro</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="lg:hidden"
                onClick={() => setIsMobileOpen(false)}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* User Info */}
          <div className="p-6 border-b border-gray-200 bg-gray-50/50">
            <div className="flex items-center space-x-3">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                AD
              </div>
              <div>
                <p className="font-semibold text-gray-900">Admin User</p>
                <p className="text-sm text-gray-600">Front Desk Staff</p>
                <div className="flex items-center gap-1 mt-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-xs text-green-600 font-medium">Online</span>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-6 space-y-2">
            <div className="space-y-1">
              {menuItems.map((item) => (
                <MenuItem key={item.id} item={item} />
              ))}
            </div>
          </nav>

          {/* Footer */}
          <div className="p-6 border-t border-gray-200 space-y-3 bg-gray-50/50">
            <Button
              variant="ghost"
              className="w-full justify-start gap-3 h-12 text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
            >
              <Activity className="w-5 h-5" />
              <span className="font-medium">Activity Log</span>
            </Button>

            <Button
              variant="ghost"
              className="w-full justify-start gap-3 h-12 text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
            >
              <Bell className="w-5 h-5" />
              <span className="font-medium">Notifications</span>
              <Badge variant="destructive" className="ml-auto text-xs">
                5
              </Badge>
            </Button>
            
            <Button
              variant="ghost"
              className="w-full justify-start gap-3 h-12 text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
            >
              <Settings className="w-5 h-5" />
              <span className="font-medium">Settings</span>
            </Button>
            
            <Button
              variant="outline"
              className="w-full justify-start gap-3 h-12 text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300 transition-colors"
              onClick={onLogout}
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Sign Out</span>
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}