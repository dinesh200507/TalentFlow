import React from 'react';
import { motion } from 'framer-motion';
import { 
  Briefcase, 
  Users, 
  ClipboardList, 
  Calendar,
  AlertCircle
} from 'lucide-react';
import { AnimatedCard } from '../ui/AnimatedCard';
import { PageTransition } from '../ui/PageTransition';
import { useJobs } from '../../hooks/useJobs';
import { useCandidates } from '../../hooks/useCandidates';

export const EnhancedDashboard: React.FC = () => {
  const { data: jobsResponse, isLoading: jobsLoading, error: jobsError } = useJobs({ pageSize: 100 });
  const { data: candidatesResponse, isLoading: candidatesLoading, error: candidatesError } = useCandidates({ pageSize: 1000 });

  const jobs = jobsResponse?.data || [];
  const candidates = candidatesResponse?.data || [];

  if (jobsLoading || candidatesLoading) {
    return (
      <PageTransition>
        <div className="flex items-center justify-center min-h-96">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Loading dashboard data...</p>
          </div>
        </div>
      </PageTransition>
    );
  }

  if (jobsError || candidatesError) {
    return (
      <PageTransition>
        <div className="flex items-center justify-center min-h-96">
          <div className="text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="w-8 h-8 text-red-600" />
            </div>
            <p className="text-red-600">Failed to load dashboard data</p>
            <p className="text-sm text-gray-500 mt-2">Please try refreshing the page</p>
          </div>
        </div>
      </PageTransition>
    );
  }

  const stats = [
    {
      title: 'Total Jobs',
      value: jobs.length.toString(),
      change: '+12%',
      changeType: 'positive',
      icon: Briefcase,
      color: 'blue'
    },
    {
      title: 'Total Candidates',
      value: candidates.length.toString(),
      change: '+8%',
      changeType: 'positive',
      icon: Users,
      color: 'green'
    },
    {
      title: 'Active Jobs',
      value: jobs.filter(job => job.status === 'active').length.toString(),
      change: '-3%',
      changeType: 'negative',
      icon: ClipboardList,
      color: 'purple'
    },
    {
      title: 'Hired Candidates',
      value: candidates.filter(c => c.stage === 'hired').length.toString(),
      change: '+25%',
      changeType: 'positive',
      icon: Calendar,
      color: 'orange'
    }
  ];

  const recentActivities = [
    ...jobs.slice(0, 2).map((job) => ({
      id: `job-${job.id}`,
      type: 'job',
      title: `New job posted: ${job.title}`,
      time: new Date(job.createdAt).toLocaleDateString(),
      icon: Briefcase,
      color: 'blue'
    })),
    ...candidates.slice(0, 2).map((candidate) => ({
      id: `candidate-${candidate.id}`,
      type: 'candidate',
      title: `${candidate.name} applied for a position`,
      time: new Date(candidate.createdAt).toLocaleDateString(),
      icon: Users,
      color: 'green'
    }))
  ].slice(0, 4);

  const upcomingTasks = [
    {
      id: 1,
      title: 'Review applications for Senior Developer role',
      priority: 'high',
      dueDate: 'Today'
    },
    {
      id: 2,
      title: 'Conduct phone screening with 5 candidates',
      priority: 'medium',
      dueDate: 'Tomorrow'
    },
    {
      id: 3,
      title: 'Update job descriptions for marketing roles',
      priority: 'low',
      dueDate: 'This week'
    }
  ];

  const chartData = [
    { stage: 'Applied', count: candidates.filter(c => c.stage === 'applied').length, color: 'bg-blue-500' },
    { stage: 'Screening', count: candidates.filter(c => c.stage === 'screen').length, color: 'bg-yellow-500' },
    { stage: 'Interview', count: candidates.filter(c => c.stage === 'tech').length, color: 'bg-green-500' },
    { stage: 'Final', count: candidates.filter(c => c.stage === 'offer').length, color: 'bg-purple-500' }
  ];

  return (
    <PageTransition>
      <div className="space-y-8">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0"
            >
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-gray-600 mt-2 text-sm sm:text-base">Welcome back! Here's what's happening with your hiring.</p>
              </div>
              <div className="flex items-center space-x-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all duration-300 text-sm sm:text-base"
                >
                  Create Job
                </motion.button>
              </div>
            </motion.div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <AnimatedCard key={stat.title} delay={index * 0.1} className="h-full">
                  <div className="flex h-full items-center justify-between">
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-slate-600">{stat.title}</p>
                      <p className="text-3xl md:text-4xl font-bold text-slate-900 leading-none">{stat.value}</p>
                      <div className="flex items-center gap-2 pt-1">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                          stat.changeType === 'positive' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
                        }`}>
                          {stat.change}
                        </span>
                        <span className="text-xs text-slate-500">from last month</span>
                      </div>
                    </div>
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-r ${
                      stat.color === 'blue' ? 'from-indigo-500 to-indigo-600' :
                      stat.color === 'green' ? 'from-emerald-500 to-emerald-600' :
                      stat.color === 'purple' ? 'from-violet-500 to-violet-600' :
                      'from-orange-500 to-orange-600'
                    }`}>
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </AnimatedCard>
              ))}
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Recent Activities */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="lg:col-span-2"
              >
                <AnimatedCard>
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">Recent Activities</h2>
                  <div className="space-y-4">
                    {recentActivities.map((activity, index) => (
                      <motion.div
                        key={activity.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center space-x-4 p-4 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center bg-gradient-to-r ${
                          activity.color === 'blue' ? 'from-blue-500 to-blue-600' :
                          activity.color === 'green' ? 'from-green-500 to-green-600' :
                          activity.color === 'purple' ? 'from-purple-500 to-purple-600' :
                          'from-orange-500 to-orange-600'
                        }`}>
                          <activity.icon className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                          <p className="text-xs text-gray-500">{activity.time}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </AnimatedCard>
              </motion.div>

              {/* Upcoming Tasks */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <AnimatedCard>
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">Upcoming Tasks</h2>
                  <div className="space-y-4">
                    {upcomingTasks.map((task, index) => (
                      <motion.div
                        key={task.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-4 rounded-lg border border-gray-200"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <p className="text-sm font-medium text-gray-900 mb-1">{task.title}</p>
                            <p className="text-xs text-gray-500">{task.dueDate}</p>
                          </div>
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                            task.priority === 'high' 
                              ? 'bg-red-100 text-red-800' 
                              : task.priority === 'medium'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-green-100 text-green-800'
                          }`}>
                            {task.priority}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </AnimatedCard>
              </motion.div>
            </div>

            {/* Analytics Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <AnimatedCard>
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Candidate Pipeline</h2>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {chartData.map((item, index) => (
                    <motion.div
                      key={item.stage}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="text-center"
                    >
                      <div className={`w-16 h-16 mx-auto rounded-full ${item.color} flex items-center justify-center mb-3`}>
                        <span className="text-white font-bold text-lg">{item.count}</span>
                      </div>
                      <h3 className="font-medium text-gray-900">{item.stage}</h3>
                      <p className="text-sm text-gray-500">{item.count} candidates</p>
                    </motion.div>
                  ))}
                </div>
              </AnimatedCard>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <AnimatedCard>
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center space-x-3 p-4 rounded-lg border border-gray-200 hover:border-blue-500 hover:bg-blue-50 transition-all"
                  >
                    <Briefcase className="w-6 h-6 text-blue-600" />
                    <span className="font-medium text-gray-900">Post New Job</span>
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center space-x-3 p-4 rounded-lg border border-gray-200 hover:border-green-500 hover:bg-green-50 transition-all"
                  >
                    <Users className="w-6 h-6 text-green-600" />
                    <span className="font-medium text-gray-900">Review Candidates</span>
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center space-x-3 p-4 rounded-lg border border-gray-200 hover:border-purple-500 hover:bg-purple-50 transition-all"
                  >
                    <ClipboardList className="w-6 h-6 text-purple-600" />
                    <span className="font-medium text-gray-900">Create Assessment</span>
                  </motion.button>
                </div>
              </AnimatedCard>
            </motion.div>
      </div>
    </PageTransition>
  );
};
