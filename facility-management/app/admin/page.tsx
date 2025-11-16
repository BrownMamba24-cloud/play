'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardHeader from '@/components/ui/DashboardHeader';
import StatCard from '@/components/ui/StatCard';
import StatusBadge from '@/components/ui/StatusBadge';
import { reports, buildings, users, activities, getBuildingById, getUserById } from '@/lib/data';
import { formatDate, getRelativeTime } from '@/lib/utils';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { IssueCategory } from '@/types';

export default function AdminDashboard() {
  const router = useRouter();
  const [currentUserId, setCurrentUserId] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'overview' | 'analytics' | 'management'>('overview');

  useEffect(() => {
    const userId = localStorage.getItem('currentUser');
    if (!userId) {
      router.push('/');
      return;
    }
    setCurrentUserId(userId);
  }, [router]);

  if (!currentUserId) return null;

  const stats = {
    total: reports.length,
    pending: reports.filter(r => r.status === 'pending').length,
    inProgress: reports.filter(r => r.status === 'in_progress').length,
    completed: reports.filter(r => r.status === 'completed').length,
    overdue: reports.filter(r => {
      const daysSinceCreated = Math.floor((Date.now() - r.createdAt.getTime()) / (1000 * 60 * 60 * 24));
      return r.status !== 'completed' && daysSinceCreated > 3;
    }).length,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader
        title="Admin Dashboard"
        subtitle="System-wide analytics and management"
        userId={currentUserId}
      />

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* System-Wide Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <StatCard
            title="Total Reports"
            value={stats.total}
            icon="📊"
            color="bg-blue-100"
          />
          <StatCard
            title="Pending"
            value={stats.pending}
            icon="⏳"
            color="bg-yellow-100"
          />
          <StatCard
            title="In Progress"
            value={stats.inProgress}
            icon="🔄"
            color="bg-purple-100"
          />
          <StatCard
            title="Completed"
            value={stats.completed}
            icon="✅"
            color="bg-green-100"
          />
          <StatCard
            title="Overdue"
            value={stats.overdue}
            icon="⚠️"
            color="bg-red-100"
          />
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px">
              <button
                onClick={() => setActiveTab('overview')}
                className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'overview'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab('analytics')}
                className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'analytics'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Analytics
              </button>
              <button
                onClick={() => setActiveTab('management')}
                className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'management'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Management
              </button>
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'overview' && <OverviewTab />}
            {activeTab === 'analytics' && <AnalyticsTab />}
            {activeTab === 'management' && <ManagementTab />}
          </div>
        </div>
      </div>
    </div>
  );
}

// Overview Tab Component
function OverviewTab() {
  // Building Breakdown
  const buildingStats = buildings.map(building => {
    const buildingReports = reports.filter(r => r.buildingId === building.id);
    return {
      name: building.name,
      pending: buildingReports.filter(r => r.status === 'pending').length,
      inProgress: buildingReports.filter(r => r.status === 'in_progress').length,
      completed: buildingReports.filter(r => r.status === 'completed').length,
      total: buildingReports.length,
    };
  });

  // Recent Activity
  const recentActivities = activities
    .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
    .slice(0, 10);

  return (
    <div className="space-y-8">
      {/* Building Breakdown */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Building Breakdown</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Building</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Pending</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">In Progress</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Completed</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {buildingStats.map((stat) => (
                <tr key={stat.name} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{stat.name}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{stat.pending}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{stat.inProgress}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{stat.completed}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-gray-900">{stat.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Activity Feed */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {recentActivities.map((activity) => {
            const user = getUserById(activity.userId);
            const report = reports.find(r => r.id === activity.reportId);
            return (
              <div key={activity.id} className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-sm font-semibold text-blue-600">
                  {user?.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900">
                    <span className="font-semibold">{user?.name}</span> {activity.action.toLowerCase()}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">{report?.title}</p>
                  <p className="text-xs text-gray-400 mt-1">{getRelativeTime(activity.timestamp)}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// Analytics Tab Component
function AnalyticsTab() {
  // Issue Category Data
  const categoryData = [
    { name: 'Electrical' as IssueCategory, value: reports.filter(r => r.category === 'Electrical').length },
    { name: 'Computer/IT' as IssueCategory, value: reports.filter(r => r.category === 'Computer/IT').length },
    { name: 'Furniture' as IssueCategory, value: reports.filter(r => r.category === 'Furniture').length },
    { name: 'Plumbing' as IssueCategory, value: reports.filter(r => r.category === 'Plumbing').length },
    { name: 'HVAC' as IssueCategory, value: reports.filter(r => r.category === 'HVAC').length },
    { name: 'Lab Equipment' as IssueCategory, value: reports.filter(r => r.category === 'Lab Equipment').length },
    { name: 'Structural' as IssueCategory, value: reports.filter(r => r.category === 'Structural').length },
    { name: 'Other' as IssueCategory, value: reports.filter(r => r.category === 'Other').length },
  ].filter(item => item.value > 0);

  // Monthly Trends (simulated)
  const monthlyData = [
    { month: 'Oct', reports: 12 },
    { month: 'Nov', reports: reports.length },
  ];

  // Status Distribution
  const statusData = [
    { name: 'Pending', value: reports.filter(r => r.status === 'pending').length, color: '#fbbf24' },
    { name: 'In Progress', value: reports.filter(r => r.status === 'in_progress').length, color: '#8b5cf6' },
    { name: 'Completed', value: reports.filter(r => r.status === 'completed').length, color: '#10b981' },
  ];

  // Technician Performance
  const technicians = users.filter(u => u.role === 'technician');
  const techPerformance = technicians.map(tech => {
    const techReports = reports.filter(r => r.technicianId === tech.id);
    const completed = techReports.filter(r => r.status === 'completed');
    const avgTime = completed.length > 0
      ? Math.round(completed.reduce((sum, r) => {
          return sum + (r.updatedAt.getTime() - r.createdAt.getTime()) / (1000 * 60 * 60 * 24);
        }, 0) / completed.length)
      : 0;
    
    return {
      name: tech.name,
      assigned: techReports.length,
      completed: completed.length,
      avgTime: avgTime,
    };
  });

  const COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#06b6d4', '#ec4899', '#6366f1'];

  return (
    <div className="space-y-8">
      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Issue Categories */}
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Issues by Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" stroke="#6b7280" angle={-45} textAnchor="end" height={100} fontSize={12} />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Bar dataKey="value" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Status Distribution */}
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Status Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Monthly Trends */}
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Monthly Report Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="reports" stroke="#3b82f6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Top Issues by Building */}
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Reports by Building</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={buildings.map(b => ({
              name: b.code,
              reports: reports.filter(r => r.buildingId === b.id).length
            }))}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Bar dataKey="reports" fill="#8b5cf6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Technician Performance */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Technician Performance</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Technician</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tasks Assigned</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Completed</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Avg Time (days)</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Completion Rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {techPerformance.map((tech) => {
                const completionRate = tech.assigned > 0 ? Math.round((tech.completed / tech.assigned) * 100) : 0;
                return (
                  <tr key={tech.name} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{tech.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{tech.assigned}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{tech.completed}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{tech.avgTime}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[100px]">
                          <div
                            className="bg-green-500 h-2 rounded-full"
                            style={{ width: `${completionRate}%` }}
                          />
                        </div>
                        <span className="text-sm text-gray-900">{completionRate}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Management Tab Component
function ManagementTab() {
  const [activeSection, setActiveSection] = useState<'users' | 'buildings' | 'export'>('users');

  return (
    <div className="space-y-6">
      {/* Section Selector */}
      <div className="flex gap-2">
        <button
          onClick={() => setActiveSection('users')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeSection === 'users'
              ? 'bg-blue-100 text-blue-700'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          User Management
        </button>
        <button
          onClick={() => setActiveSection('buildings')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeSection === 'buildings'
              ? 'bg-blue-100 text-blue-700'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          Buildings & Rooms
        </button>
        <button
          onClick={() => setActiveSection('export')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeSection === 'export'
              ? 'bg-blue-100 text-blue-700'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          Export Reports
        </button>
      </div>

      {/* Content */}
      {activeSection === 'users' && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">User Management</h3>
            <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium">
              + Add User
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{user.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{user.email}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <button className="text-blue-600 hover:text-blue-800 mr-3">Edit</button>
                      <button className="text-red-600 hover:text-red-800">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeSection === 'buildings' && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Buildings & Rooms</h3>
            <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium">
              + Add Building
            </button>
          </div>
          <div className="space-y-4">
            {buildings.map((building) => (
              <div key={building.id} className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-gray-900">{building.name}</h4>
                    <p className="text-sm text-gray-500">Code: {building.code}</p>
                  </div>
                  <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                    + Add Room
                  </button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {/* Placeholder for rooms */}
                  <div className="bg-white border border-gray-200 rounded p-2 text-sm text-gray-600">
                    Room 101
                  </div>
                  <div className="bg-white border border-gray-200 rounded p-2 text-sm text-gray-600">
                    Room 102
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeSection === 'export' && (
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Export Reports</h3>
          <div className="bg-gray-50 rounded-lg p-6 space-y-4">
            <p className="text-sm text-gray-600">Generate and download reports in various formats</p>
            <div className="flex gap-3">
              <button
                onClick={() => alert('Exporting to PDF... (Demo mode)')}
                className="px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-medium"
              >
                📄 Export as PDF
              </button>
              <button
                onClick={() => alert('Exporting to CSV... (Demo mode)')}
                className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-medium"
              >
                📊 Export as CSV
              </button>
              <button
                onClick={() => alert('Exporting to Excel... (Demo mode)')}
                className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
              >
                📈 Export as Excel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
