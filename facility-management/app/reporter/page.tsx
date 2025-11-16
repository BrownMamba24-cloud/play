'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardHeader from '@/components/ui/DashboardHeader';
import StatCard from '@/components/ui/StatCard';
import StatusBadge from '@/components/ui/StatusBadge';
import PriorityBadge from '@/components/ui/PriorityBadge';
import { getReportsByReporter, getBuildingById, getRoomById } from '@/lib/data';
import { formatDate } from '@/lib/utils';
import { Report } from '@/types';

export default function ReporterDashboard() {
  const router = useRouter();
  const [currentUserId, setCurrentUserId] = useState<string>('');
  const [reports, setReports] = useState<Report[]>([]);
  const [showReportForm, setShowReportForm] = useState(false);
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);

  useEffect(() => {
    const userId = localStorage.getItem('currentUser');
    if (!userId) {
      router.push('/');
      return;
    }
    setCurrentUserId(userId);
    const userReports = getReportsByReporter(userId);
    setReports(userReports.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()));
  }, [router]);

  if (!currentUserId) return null;

  const stats = {
    total: reports.length,
    pending: reports.filter(r => r.status === 'pending').length,
    inProgress: reports.filter(r => r.status === 'in_progress').length,
    completed: reports.filter(r => r.status === 'completed').length,
  };

  const recentReports = reports.slice(0, 10);

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader
        title="Reporter Dashboard"
        subtitle="Submit reports and track facility issues"
        userId={currentUserId}
      />

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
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
        </div>

        {/* Report Issue Button */}
        <div className="mb-8">
          <button
            onClick={() => setShowReportForm(true)}
            className="w-full md:w-auto px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl"
          >
            + Report an Issue
          </button>
        </div>

        {/* Recent Reports */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Recent Reports</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Issue
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Building
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Room
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Priority
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {recentReports.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-6 py-12 text-center text-gray-500">
                      No reports submitted yet. Click "Report an Issue" to get started.
                    </td>
                  </tr>
                ) : (
                  recentReports.map((report) => {
                    const building = getBuildingById(report.buildingId);
                    const room = getRoomById(report.roomId);
                    return (
                      <tr key={report.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <div className="text-sm font-medium text-gray-900">{report.title}</div>
                          <div className="text-xs text-gray-500">{report.category}</div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900">
                          {building?.name}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900">
                          {room?.roomNumber}
                        </td>
                        <td className="px-6 py-4">
                          <PriorityBadge priority={report.priority} />
                        </td>
                        <td className="px-6 py-4">
                          <StatusBadge status={report.status} />
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500">
                          {formatDate(report.createdAt)}
                        </td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => setSelectedReport(report)}
                            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                          >
                            View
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

      {/* Report Form Modal */}
      {showReportForm && (
        <ReportFormModal onClose={() => setShowReportForm(false)} reporterId={currentUserId} />
      )}

      {/* Report Detail Modal */}
      {selectedReport && (
        <ReportDetailModal report={selectedReport} onClose={() => setSelectedReport(null)} />
      )}
    </div>
  );
}

// Report Form Modal Component
function ReportFormModal({ onClose, reporterId }: { onClose: () => void; reporterId: string }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Computer/IT' as const,
    buildingId: '',
    roomId: '',
    priority: 'medium' as const,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Report submitted successfully! (Demo mode - data not persisted)');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">Report an Issue</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            ✕
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Issue Title *
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Brief description of the issue"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description *
            </label>
            <textarea
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Detailed description of the problem"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category *
              </label>
              <select
                required
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="Electrical">Electrical</option>
                <option value="Computer/IT">Computer/IT</option>
                <option value="Furniture">Furniture</option>
                <option value="Plumbing">Plumbing</option>
                <option value="HVAC">HVAC</option>
                <option value="Lab Equipment">Lab Equipment</option>
                <option value="Structural">Structural</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Priority *
              </label>
              <select
                required
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value as any })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="low">🟢 Low</option>
                <option value="medium">🟡 Medium</option>
                <option value="urgent">🔴 Urgent</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Upload Images/Videos
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors cursor-pointer">
              <input type="file" multiple accept="image/*,video/*" className="hidden" id="file-upload" />
              <label htmlFor="file-upload" className="cursor-pointer">
                <div className="text-4xl mb-2">📁</div>
                <p className="text-sm text-gray-600">Click to upload or drag and drop</p>
                <p className="text-xs text-gray-500 mt-1">Images or videos (Max 10MB)</p>
              </label>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all"
            >
              Submit Report
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Report Detail Modal Component
function ReportDetailModal({ report, onClose }: { report: Report; onClose: () => void }) {
  const building = getBuildingById(report.buildingId);
  const room = getRoomById(report.roomId);

  const statusSteps = [
    { status: 'pending', label: 'Pending', active: true },
    { status: 'in_progress', label: 'In Progress', active: report.status === 'in_progress' || report.status === 'fixed' || report.status === 'completed' },
    { status: 'fixed', label: 'Fixed', active: report.status === 'fixed' || report.status === 'completed' },
    { status: 'completed', label: 'Completed', active: report.status === 'completed' },
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">Report Details</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            ✕
          </button>
        </div>
        <div className="p-6 space-y-6">
          {/* Status Timeline */}
          <div className="bg-gray-50 rounded-xl p-6">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Status Timeline</h3>
            <div className="flex items-center justify-between">
              {statusSteps.map((step, index) => (
                <div key={step.status} className="flex items-center flex-1">
                  <div className="flex flex-col items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      step.active ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-400'
                    }`}>
                      {step.active ? '✓' : index + 1}
                    </div>
                    <p className={`text-xs mt-2 ${step.active ? 'text-blue-600 font-medium' : 'text-gray-500'}`}>
                      {step.label}
                    </p>
                  </div>
                  {index < statusSteps.length - 1 && (
                    <div className={`flex-1 h-1 mx-2 ${
                      step.active && statusSteps[index + 1].active ? 'bg-blue-500' : 'bg-gray-200'
                    }`} />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Report Info */}
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{report.title}</h3>
              <div className="flex gap-2 mt-2">
                <PriorityBadge priority={report.priority} />
                <StatusBadge status={report.status} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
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
                <span className="ml-2 font-medium text-gray-900">{report.category}</span>
              </div>
              <div>
                <span className="text-gray-500">Reported:</span>
                <span className="ml-2 font-medium text-gray-900">{formatDate(report.createdAt)}</span>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-gray-700 mb-2">Description</h4>
              <p className="text-sm text-gray-600">{report.description}</p>
            </div>

            {report.remarks && (
              <div>
                <h4 className="text-sm font-semibold text-gray-700 mb-2">Technician Remarks</h4>
                <p className="text-sm text-gray-600">{report.remarks}</p>
              </div>
            )}

            {/* Media Preview */}
            {(report.beforeMedia.length > 0 || report.afterMedia.length > 0) && (
              <div>
                <h4 className="text-sm font-semibold text-gray-700 mb-3">Media</h4>
                <div className="grid grid-cols-2 gap-4">
                  {report.beforeMedia.length > 0 && (
                    <div>
                      <p className="text-xs text-gray-500 mb-2">Before</p>
                      <div className="bg-gray-100 rounded-lg h-32 flex items-center justify-center text-gray-400">
                        📷 Image Preview
                      </div>
                    </div>
                  )}
                  {report.afterMedia.length > 0 && (
                    <div>
                      <p className="text-xs text-gray-500 mb-2">After</p>
                      <div className="bg-gray-100 rounded-lg h-32 flex items-center justify-center text-gray-400">
                        📷 Image Preview
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
