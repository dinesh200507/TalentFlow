import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar, Users, FileText, Edit } from 'lucide-react';
import { useJobs } from '../../hooks/useJobs';
import { useCandidates } from '../../hooks/useCandidates';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { LoadingSpinner } from '../ui/Loading';
import { format } from 'date-fns';

export const JobDetail: React.FC = () => {
  const { jobId } = useParams<{ jobId: string }>();
  const { data: jobsResponse } = useJobs({});
  const { data: candidatesResponse } = useCandidates({ search: '', stage: '' });

  const job = jobsResponse?.data.find(j => j.id === jobId);
  const jobCandidates = candidatesResponse?.data.filter(c => c.jobId === jobId) || [];

  if (!job) {
    return <LoadingSpinner text="Loading job details..." />;
  }

  const candidatesByStage = {
    applied: jobCandidates.filter(c => c.stage === 'applied').length,
    screen: jobCandidates.filter(c => c.stage === 'screen').length,
    tech: jobCandidates.filter(c => c.stage === 'tech').length,
    offer: jobCandidates.filter(c => c.stage === 'offer').length,
    hired: jobCandidates.filter(c => c.stage === 'hired').length,
    rejected: jobCandidates.filter(c => c.stage === 'rejected').length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Link to="/jobs" className="text-gray-500 hover:text-gray-700">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <h1 className="text-2xl font-bold text-gray-900">{job.title}</h1>
            <Badge variant={job.status === 'active' ? 'success' : 'default'}>
              {job.status}
            </Badge>
          </div>
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            {job.location && (
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-1" />
                {job.location}
              </div>
            )}
            <div className="flex items-center">
              <Calendar className="w-4 h-4 mr-1" />
              Created {format(new Date(job.createdAt), 'MMMM d, yyyy')}
            </div>
          </div>
        </div>
        <Button variant="outline" leftIcon={<Edit className="w-4 h-4" />}>
          Edit Job
        </Button>
      </div>

      {/* Job Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Job Description</h2>
            {job.description ? (
              <p className="text-gray-700 whitespace-pre-line">{job.description}</p>
            ) : (
              <p className="text-gray-500 italic">No description provided</p>
            )}

            {job.tags.length > 0 && (
              <div className="mt-6">
                <h3 className="text-sm font-medium text-gray-900 mb-2">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {job.tags.map((tag) => (
                    <Badge key={tag} variant="info" size="sm">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          {/* Candidate Pipeline */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Users className="w-5 h-5 mr-2" />
              Candidate Pipeline
            </h2>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Applied</span>
                <Badge variant="info">{candidatesByStage.applied}</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Phone Screen</span>
                <Badge variant="warning">{candidatesByStage.screen}</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Technical</span>
                <Badge variant="info">{candidatesByStage.tech}</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Offer</span>
                <Badge variant="warning">{candidatesByStage.offer}</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Hired</span>
                <Badge variant="success">{candidatesByStage.hired}</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Rejected</span>
                <Badge variant="error">{candidatesByStage.rejected}</Badge>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex justify-between items-center font-medium">
                <span>Total Candidates</span>
                <span>{jobCandidates.length}</span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
            <div className="space-y-2">
              <Link to={`/candidates?job=${job.id}`} className="block">
                <Button variant="outline" className="w-full justify-start" leftIcon={<Users className="w-4 h-4" />}>
                  View Candidates
                </Button>
              </Link>
              <Link to={`/assessments/${job.id}`} className="block">
                <Button variant="outline" className="w-full justify-start" leftIcon={<FileText className="w-4 h-4" />}>
                  Manage Assessment
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};