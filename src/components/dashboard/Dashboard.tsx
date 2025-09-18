import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  Briefcase, 
  FileText, 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  Target
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { useJobs } from '../../hooks/useJobs';
import { useCandidates } from '../../hooks/useCandidates';

export const Dashboard: React.FC = () => {
  const { data: jobsResponse, isLoading: jobsLoading, error: jobsError } = useJobs({ pageSize: 100 });
  const { data: candidatesResponse, isLoading: candidatesLoading, error: candidatesError } = useCandidates({ pageSize: 1000 });

  const jobs = jobsResponse?.data || [];
  const candidates = candidatesResponse?.data || [];

  if (jobsLoading || candidatesLoading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard data...</p>
        </div>
      </div>
    );
  }

  if (jobsError || candidatesError) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <div className="w-16 h-16 bg-error-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8 text-error-600" />
          </div>
          <p className="text-error-600">Failed to load dashboard data</p>
          <p className="text-sm text-gray-500 mt-2">Please try refreshing the page</p>
        </div>
      </div>
    );
  }

  const stats = {
    totalJobs: jobs.length,
    activeJobs: jobs.filter(job => job.status === 'active').length,
    totalCandidates: candidates.length,
    hiredCandidates: candidates.filter(c => c.stage === 'hired').length,
    pendingCandidates: candidates.filter(c => ['applied', 'screen', 'tech', 'offer'].includes(c.stage)).length,
    rejectedCandidates: candidates.filter(c => c.stage === 'rejected').length,
  };

  const recentJobs = jobs
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const recentCandidates = candidates
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const getStageColor = (stage: string) => {
    switch (stage) {
      case 'applied': return 'default';
      case 'screen': return 'info';
      case 'tech': return 'warning';
      case 'offer': return 'accent';
      case 'hired': return 'success';
      case 'rejected': return 'error';
      default: return 'default';
    }
  };

  const getStageLabel = (stage: string) => {
    switch (stage) {
      case 'applied': return 'Applied';
      case 'screen': return 'Phone Screen';
      case 'tech': return 'Technical';
      case 'offer': return 'Offer';
      case 'hired': return 'Hired';
      case 'rejected': return 'Rejected';
      default: return stage;
    }
  };

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary-500 to-accent-500 rounded-2xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome back, Sarah!</h1>
            <p className="text-primary-100 text-lg">
              Here's what's happening with your hiring pipeline today.
            </p>
          </div>
          <div className="hidden md:block">
            <div className="w-24 h-24 bg-white/20 rounded-2xl flex items-center justify-center">
              <Target className="w-12 h-12 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card hover className="animate-slide-up">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-secondary-600">Total Jobs</p>
                <p className="text-3xl font-bold text-secondary-900">{stats.totalJobs}</p>
                <div className="flex items-center mt-2">
                  <ArrowUpRight className="w-4 h-4 text-success-500 mr-1" />
                  <span className="text-sm text-success-600">+12% from last month</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-primary-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card hover className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-secondary-600">Total Candidates</p>
                <p className="text-3xl font-bold text-secondary-900">{stats.totalCandidates}</p>
                <div className="flex items-center mt-2">
                  <ArrowUpRight className="w-4 h-4 text-success-500 mr-1" />
                  <span className="text-sm text-success-600">+8% from last month</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-accent-100 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-accent-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card hover className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-secondary-600">Hired</p>
                <p className="text-3xl font-bold text-secondary-900">{stats.hiredCandidates}</p>
                <div className="flex items-center mt-2">
                  <ArrowUpRight className="w-4 h-4 text-success-500 mr-1" />
                  <span className="text-sm text-success-600">+15% from last month</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-success-100 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-success-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card hover className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-secondary-600">Pending</p>
                <p className="text-3xl font-bold text-secondary-900">{stats.pendingCandidates}</p>
                <div className="flex items-center mt-2">
                  <Clock className="w-4 h-4 text-warning-500 mr-1" />
                  <span className="text-sm text-warning-600">In pipeline</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-warning-100 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-warning-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Jobs */}
        <Card className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Recent Jobs</CardTitle>
              <Link to="/jobs">
                <Button variant="ghost" size="sm" rightIcon={<ArrowUpRight className="w-4 h-4" />}>
                  View All
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentJobs.map((job) => (
                <div key={job.id} className="flex items-center justify-between p-4 bg-secondary-50 rounded-lg hover:bg-secondary-100 transition-colors">
                  <div className="flex-1">
                    <Link to={`/jobs/${job.id}`} className="font-medium text-secondary-900 hover:text-primary-600 transition-colors">
                      {job.title}
                    </Link>
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge variant={job.status === 'active' ? 'success' : 'default'} size="xs">
                        {job.status}
                      </Badge>
                      <span className="text-sm text-secondary-500">
                        {candidates.filter(c => c.jobId === job.id).length} candidates
                      </span>
                    </div>
                  </div>
                  <div className="text-sm text-secondary-500">
                    {new Date(job.createdAt).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Candidates */}
        <Card className="animate-slide-up" style={{ animationDelay: '0.5s' }}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Recent Candidates</CardTitle>
              <Link to="/candidates">
                <Button variant="ghost" size="sm" rightIcon={<ArrowUpRight className="w-4 h-4" />}>
                  View All
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentCandidates.map((candidate) => (
                <div key={candidate.id} className="flex items-center justify-between p-4 bg-secondary-50 rounded-lg hover:bg-secondary-100 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-primary-400 to-accent-400 rounded-full flex items-center justify-center">
                      <span className="text-white font-medium text-sm">
                        {candidate.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div className="flex-1">
                      <Link to={`/candidates/${candidate.id}`} className="font-medium text-secondary-900 hover:text-primary-600 transition-colors">
                        {candidate.name}
                      </Link>
                      <p className="text-sm text-secondary-500">{candidate.email}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end space-y-1">
                    <Badge variant={getStageColor(candidate.stage)} size="xs">
                      {getStageLabel(candidate.stage)}
                    </Badge>
                    <span className="text-xs text-secondary-500">
                      {new Date(candidate.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="animate-slide-up" style={{ animationDelay: '0.6s' }}>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link to="/jobs">
              <Button variant="outline" fullWidth className="h-16 flex-col space-y-2">
                <Briefcase className="w-6 h-6" />
                <span>Create New Job</span>
              </Button>
            </Link>
            <Link to="/candidates">
              <Button variant="outline" fullWidth className="h-16 flex-col space-y-2">
                <Users className="w-6 h-6" />
                <span>View Candidates</span>
              </Button>
            </Link>
            <Link to="/assessments">
              <Button variant="outline" fullWidth className="h-16 flex-col space-y-2">
                <FileText className="w-6 h-6" />
                <span>Create Assessment</span>
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};






