'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardHeader from '@/components/ui/DashboardHeader';
import StatCard from '@/components/ui/StatCard';
import StatusBadge from '@/components/ui/StatusBadge';
import PriorityBadge from '@/components/ui/PriorityBadge';
import { getReportsByTechnician, getBuildingById, getRoomById, getUserById, getActivitiesByReport, reports } from '@/lib/data';
import { formatDate, getRelativeTime } from '@/lib/utils';
import { Report } from '@/types';

export default function TechnicianDashboard() {
  const router = useRouter();
  const [currentUserId, setCurrentUserId] = useState<string>('');
  const [assignedReports, setAssignedReports] = useState<Report[]>([]);
  const [selectedTask, setSelectedTask] = useState<Report | null>(null);

  useEffect(() => {
    const userId = localStorage.getItem('currentUser');
    if (!userId) {
      router.push('/');
      return;
    }
    setCurrentUserId(userId);
    const techReports = getReportsByTechnician(userId);
    setAssignedReports(techReports.sort((a, b) => {
      // Sort by priority first, then by date
      const priorityOrder = { urgent: 0, medium: 1, low: 2 };
      if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      }
      return b.createdAt.getTime() - a.createdAt.getTime();
    }));
  }, [router]);

  if (!currentUserId) return null;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const stats = {
    assigned: assignedReports.length,
    inProgress: assignedReports.filter(r => r.status === 'in_progress').length,
    completedToday: assignedReports.filter(r => {
      const completedDate = new Date(r.updatedAt);
      completedDate.setHours(0, 0, 0, 0);
      return r.status === 'completed' && completedDate.getTime() === today.getTime();
    }).length,
    overdue: assignedReports.filter(r => {
      const daysSinceCreated = Math.floor((Date.now() - r.createdAt.getTime()) / (1000 * 60 * 60 * 24));
      return r.status !== 'completed' && daysSinceCreated > 3;
    }).length,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader
        title="Technician Dashboard"
        subtitle="Manage assigned tasks and update repair status"
        userId={currentUserId}
      />

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Assigned to Me"
            value={stats.assigned}
            icon="📋"
            color="bg-blue-100"
          />
          <StatCard
            title="In Progress"
            value={stats.inProgress}
            icon="🔄"
            color="bg-purple-100"
          />
          <StatCard
            title="Completed Today"
            value={stats.completedToday}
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

        {/* Assigned Tasks */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Assigned Tasks</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Issue
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Room
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Building
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Priority
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Reported
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {assignedReports.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-6 py-12 text-center text-gray-500">
                      No tasks assigned yet.
                    </td>
                  </tr>
                ) : (
                  assignedReports.map((report) => {
                    const building = getBuildingById(report.buildingId);
                    const room = getRoomById(report.roomId);
                    return (
                      <tr key={report.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <div className="text-sm font-medium text-gray-900">{report.title}</div>
                          <div className="text-xs text-gray-500">{report.category}</div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900">
                          {room?.roomNumber}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900">
                          {building?.name}
                        </td>
                        <td className="px-6 py-4">
                          <PriorityBadge priority={report.priority} />
                        </td>
                        <td className="px-6 py-4">
                          <StatusBadge status={report.status} />
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500">
                          {getRelativeTime(report.createdAt)}
                        </td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => setSelectedTask(report)}
                            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                          >
                            Manage
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Task Detail Modal */}
      {selectedTask && (
        <TaskDetailModal
          task={selectedTask}
          onClose={() => setSelectedTask(null)}
          technicianId={currentUserId}
        />
      )}
    </div>
  );
}

// Task Detail Modal Component
function TaskDetailModal({ task, onClose, technicianId }: { task: Report; onClose: () => void; technicianId: string }) {
  const [status, setStatus] = useState(task.status);
  const [remarks, setRemarks] = useState(task.remarks || '');
  
  const building = getBuildingById(task.buildingId);
  const room = getRoomById(task.roomId);
  const reporter = getUserById(task.reporterId);
  const activities = getActivitiesByReport(task.id);

  const handleUpdateStatus = () => {
    alert(`Status updated to: ${status}\n(Demo mode - data not persisted)`);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">Task Details</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            ✕
          </button>
        </div>
        
        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Task Info */}
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">{task.title}</h3>
                <div className="flex gap-2 mb-4">
                  <PriorityBadge priority={task.priority} />
                  <StatusBadge status={task.status} />
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                  <div>
                    <span className="text-gray-500">Building:</span>
                    <span className="ml-2 font-medium text-gray-900">{building?.name}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Room:</span>
                    <span className="ml-2 font-medium text-gray-900">{room?.roomNumber} - {room?.roomName}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Category:</span>
                    <span className="ml-2 font-medium text-gray-900">{task.category}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Reporter:</span>
                    <span className="ml-2 font-medium text-gray-900">{reporter?.name}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Reported:</span>
                    <span className="ml-2 font-medium text-gray-900">{formatDate(task.createdAt)}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Last Updated:</span>
                    <span className="ml-2 font-medium text-gray-900">{formatDate(task.updatedAt)}</span>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">Description</h4>
                  <p className="text-sm text-gray-600">{task.description}</p>
                </div>
              </div>

              {/* Update Status */}
              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Update Status</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Status
                    </label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value as any)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="pending">Pending</option>
                      <option value="in_progress">In Progress</option>
                      <option value="fixed">Fixed</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Remarks
                    </label>
                    <textarea
                      value={remarks}
                      onChange={(e) => setRemarks(e.target.value)}
                      rows={4}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Add notes about the repair work..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Upload Before/After Images
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-blue-400 transition-colors cursor-pointer">
                        <input type="file" accept="image/*" className="hidden" id="before-upload" />
                        <label htmlFor="before-upload" className="cursor-pointer">
                          <div className="text-2xl mb-1">📷</div>
                          <p className="text-xs text-gray-600">Before</p>
                        </label>
                      </div>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-blue-400 transition-colors cursor-pointer">
                        <input type="file" accept="image/*" className="hidden" id="after-upload" />
                        <label htmlFor="after-upload" className="cursor-pointer">
                          <div className="text-2xl mb-1">📷</div>
                          <p className="text-xs text-gray-600">After</p>
                        </label>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleUpdateStatus}
                    className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all"
                  >
                    Update Task
                  </button>
                </div>
              </div>
            </div>

            {/* Activity Log Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-gray-50 rounded-xl p-6 sticky top-24">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Activity Log</h3>
                <div className="space-y-4">
                  {activities.length === 0 ? (
                    <p className="text-sm text-gray-500">No activity yet</p>
                  ) : (
                    activities.map((activity) => {
                      const user = getUserById(activity.userId);
                      return (
                        <div key={activity.id} className="flex gap-3">
                          <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-sm">
                            {user?.name.charAt(0)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                            <p className="text-xs text-gray-500">{user?.name}</p>
                            <p className="text-xs text-gray-400">{getRelativeTime(activity.timestamp)}</p>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
