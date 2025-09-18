import React, { useState } from 'react';
import { Plus, Search, Filter, Archive, ArchiveRestore, GripVertical, Grid, List, BarChart3, ArrowLeft, ArrowRight, Briefcase } from 'lucide-react';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useJobs, useUpdateJob, useReorderJobs } from '../../hooks/useJobs';
import { useCandidates } from '../../hooks/useCandidates';
import { Job } from '../../types';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';
import { LoadingSpinner } from '../ui/Loading';
import { JobForm } from './JobForm';
import { SortableJobCard } from './SortableJobCard';

export const JobList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isJobFormOpen, setIsJobFormOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<Job | null>(null);
  const [page, setPage] = useState(1);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const { data: jobsResponse, isLoading, error } = useJobs({
    search: searchTerm,
    status: statusFilter === 'all' ? '' : statusFilter,
    page,
    pageSize: 20,
    sort: 'order'
  });

  const { data: candidatesResponse } = useCandidates({ pageSize: 1000 });
  const updateJobMutation = useUpdateJob();
  const reorderJobsMutation = useReorderJobs();

  const candidates = candidatesResponse?.data || [];

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = async (event: any) => {
    const { active, over } = event;

    if (active.id !== over.id && jobsResponse?.data) {
      const jobs = jobsResponse.data;
      const oldIndex = jobs.findIndex(job => job.id === active.id);
      const newIndex = jobs.findIndex(job => job.id === over.id);

      const reorderedJobs = arrayMove(jobs, oldIndex, newIndex);
      
      // Optimistic update
      const fromOrder = jobs[oldIndex].order;
      const toOrder = jobs[newIndex].order;

      try {
        await reorderJobsMutation.mutateAsync({ fromOrder, toOrder });
      } catch (error) {
        // The UI will revert automatically via React Query
        console.error('Failed to reorder jobs:', error);
      }
    }
  };

  const handleArchiveJob = async (job: Job) => {
    const newStatus = job.status === 'active' ? 'archived' : 'active';
    await updateJobMutation.mutateAsync({
      id: job.id,
      status: newStatus
    });
  };

  const handleEditJob = (job: Job) => {
    setEditingJob(job);
    setIsJobFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsJobFormOpen(false);
    setEditingJob(null);
  };

  if (isLoading) return <LoadingSpinner text="Loading jobs..." />;
  if (error) return <div className="p-8 text-center text-error-600">Failed to load jobs</div>;
  if (!jobsResponse) return null;

  const { data: jobs, total, totalPages } = jobsResponse;

  const getCandidateCount = (jobId: string) => {
    return candidates.filter(c => c.jobId === jobId).length;
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        <div>
          <h1 className="text-4xl font-bold text-secondary-900 mb-2">Jobs</h1>
          <p className="text-lg text-secondary-600">Manage your job postings and hiring pipeline</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button 
            onClick={() => setIsJobFormOpen(true)} 
            leftIcon={<Plus className="w-5 h-5" />}
            size="lg"
            className="shadow-medium hover:shadow-large"
          >
            Create Job
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-r from-primary-500 to-primary-600 text-white">
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary-100 text-sm font-medium">Total Jobs</p>
                <p className="text-3xl font-bold">{total}</p>
              </div>
              <BarChart3 className="w-8 h-8 text-primary-200" />
            </div>
          </div>
        </Card>
        
        <Card className="bg-gradient-to-r from-success-500 to-success-600 text-white">
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-success-100 text-sm font-medium">Active Jobs</p>
                <p className="text-3xl font-bold">{jobs.filter(j => j.status === 'active').length}</p>
              </div>
              <BarChart3 className="w-8 h-8 text-success-200" />
            </div>
          </div>
        </Card>
        
        <Card className="bg-gradient-to-r from-accent-500 to-accent-600 text-white">
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-accent-100 text-sm font-medium">Total Candidates</p>
                <p className="text-3xl font-bold">{candidates.length}</p>
              </div>
              <BarChart3 className="w-8 h-8 text-accent-200" />
            </div>
          </div>
        </Card>
      </div>

      {/* Filters and Controls */}
      <Card>
        <div className="p-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <Input
                placeholder="Search jobs by title, location, or tags..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                leftIcon={<Search className="w-4 h-4" />}
                size="lg"
                variant="filled"
              />
            </div>
            <div className="flex items-center space-x-3">
              <Select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                options={[
                  { value: 'all', label: 'All Jobs' },
                  { value: 'active', label: 'Active' },
                  { value: 'archived', label: 'Archived' }
                ]}
              />
              <div className="flex items-center bg-secondary-100 rounded-lg p-1">
                <Button
                  variant={viewMode === 'grid' ? 'primary' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  leftIcon={<Grid className="w-4 h-4" />}
                />
                <Button
                  variant={viewMode === 'list' ? 'primary' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  leftIcon={<List className="w-4 h-4" />}
                />
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Results Summary */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <p className="text-sm text-secondary-600">
            Showing <span className="font-semibold text-secondary-900">{jobs.length}</span> of{' '}
            <span className="font-semibold text-secondary-900">{total}</span> jobs
          </p>
          <Badge variant="info" size="sm">
            {statusFilter === 'all' ? 'All Status' : statusFilter}
          </Badge>
        </div>
        <div className="flex items-center space-x-2 text-sm text-secondary-500">
          <GripVertical className="w-4 h-4" />
          <span>Drag to reorder</span>
        </div>
      </div>

      {/* Job List */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={jobs.map(job => job.id)} strategy={verticalListSortingStrategy}>
          <div className={viewMode === 'grid' ? 'grid grid-cols-1 lg:grid-cols-2 gap-6' : 'space-y-4'}>
            {jobs.map((job, index) => (
              <div
                key={job.id}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <SortableJobCard
                  job={job}
                  onEdit={handleEditJob}
                  onArchive={handleArchiveJob}
                  isUpdating={updateJobMutation.isPending}
                  candidateCount={getCandidateCount(job.id)}
                />
              </div>
            ))}
          </div>
        </SortableContext>
      </DndContext>

      {/* Pagination */}
      {totalPages > 1 && (
        <Card>
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <span className="text-sm text-secondary-600">
                  Page <span className="font-semibold text-secondary-900">{page}</span> of{' '}
                  <span className="font-semibold text-secondary-900">{totalPages}</span>
                </span>
                <Badge variant="info" size="sm">
                  {total} total jobs
                </Badge>
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  disabled={page <= 1}
                  onClick={() => setPage(page - 1)}
                  leftIcon={<ArrowLeft className="w-4 h-4" />}
                >
                  Previous
                </Button>
                <Button
                  variant="outline"
                  disabled={page >= totalPages}
                  onClick={() => setPage(page + 1)}
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Next
                </Button>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Empty State */}
      {jobs.length === 0 && (
        <Card className="text-center py-16">
          <div className="w-24 h-24 bg-gradient-to-br from-primary-100 to-accent-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
            <Briefcase className="w-12 h-12 text-primary-500" />
          </div>
          <h3 className="text-2xl font-bold text-secondary-900 mb-3">No jobs found</h3>
          <p className="text-lg text-secondary-600 mb-8 max-w-md mx-auto">
            {searchTerm || statusFilter !== 'all'
              ? 'Try adjusting your search criteria to find what you\'re looking for'
              : 'Get started by creating your first job posting and begin building your talent pipeline'
            }
          </p>
          {!searchTerm && statusFilter === 'all' && (
            <Button 
              onClick={() => setIsJobFormOpen(true)} 
              leftIcon={<Plus className="w-5 h-5" />}
              size="lg"
              className="shadow-medium hover:shadow-large"
            >
              Create Your First Job
            </Button>
          )}
        </Card>
      )}

      {/* Job Form Modal */}
      {isJobFormOpen && (
        <JobForm
          job={editingJob}
          onClose={handleCloseForm}
        />
      )}
    </div>
  );
};