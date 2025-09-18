import React, { useState, useMemo } from 'react';
import { Search, Filter, Users, Eye } from 'lucide-react';
import { useVirtualizer } from '@tanstack/react-virtual';
import { Link } from 'react-router-dom';
import { useCandidates } from '../../hooks/useCandidates';
import { Candidate } from '../../types';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Badge } from '../ui/Badge';
import { LoadingSpinner } from '../ui/Loading';
import { format } from 'date-fns';

export const CandidateList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [stageFilter, setStageFilter] = useState('all');
  
  const { data: candidatesResponse, isLoading, error } = useCandidates({
    pageSize: 1000 // Load all candidates for virtualization
  });

  // Client-side filtering for real-time search experience
  const filteredCandidates = useMemo(() => {
    if (!candidatesResponse?.data) return [];
    
    return candidatesResponse.data.filter(candidate => {
      const matchesSearch = searchTerm === '' || 
        candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        candidate.email.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStage = stageFilter === 'all' || candidate.stage === stageFilter;
      
      return matchesSearch && matchesStage;
    });
  }, [candidatesResponse?.data, searchTerm, stageFilter]);

  const parentRef = React.useRef<HTMLDivElement>(null);

  const virtualizer = useVirtualizer({
    count: filteredCandidates.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 80,
    overscan: 10,
  });

  const getStageColor = (stage: string) => {
    switch (stage) {
      case 'applied': return 'default';
      case 'screen': return 'info';
      case 'tech': return 'warning';
      case 'offer': return 'warning';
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

  if (isLoading) return <LoadingSpinner text="Loading candidates..." />;
  if (error) return <div className="p-8 text-center text-red-600">Failed to load candidates</div>;
  if (!candidatesResponse) return null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Candidates</h1>
          <p className="text-gray-600">Manage your talent pipeline</p>
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <Users className="w-4 h-4" />
          <span>{filteredCandidates.length} candidates</span>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <Input
            placeholder="Search candidates by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            leftIcon={<Search className="w-4 h-4" />}
          />
        </div>
        <Select
          value={stageFilter}
          onChange={(e) => setStageFilter(e.target.value)}
          options={[
            { value: 'all', label: 'All Stages' },
            { value: 'applied', label: 'Applied' },
            { value: 'screen', label: 'Phone Screen' },
            { value: 'tech', label: 'Technical' },
            { value: 'offer', label: 'Offer' },
            { value: 'hired', label: 'Hired' },
            { value: 'rejected', label: 'Rejected' }
          ]}
        />
      </div>

      {/* Virtualized List */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        {filteredCandidates.length === 0 ? (
          <div className="text-center py-12">
            <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No candidates found</h3>
            <p className="text-gray-600">
              {searchTerm || stageFilter !== 'all'
                ? 'Try adjusting your search criteria'
                : 'Candidates will appear here as they apply for jobs'
              }
            </p>
          </div>
        ) : (
          <div
            ref={parentRef}
            className="h-[600px] overflow-auto"
          >
            <div
              style={{
                height: `${virtualizer.getTotalSize()}px`,
                width: '100%',
                position: 'relative',
              }}
            >
              {virtualizer.getVirtualItems().map((virtualItem) => {
                const candidate = filteredCandidates[virtualItem.index];
                return (
                  <div
                    key={candidate.id}
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: `${virtualItem.size}px`,
                      transform: `translateY(${virtualItem.start}px)`,
                    }}
                  >
                    <div className="p-4 border-b border-gray-200 hover:bg-gray-50 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                            <span className="text-white font-medium text-sm">
                              {candidate.name.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <Link
                                to={`/candidates/${candidate.id}`}
                                className="text-sm font-medium text-gray-900 hover:text-blue-600 transition-colors truncate"
                              >
                                {candidate.name}
                              </Link>
                              <Badge variant={getStageColor(candidate.stage)} size="sm">
                                {getStageLabel(candidate.stage)}
                              </Badge>
                            </div>
                            <div className="flex items-center space-x-4 text-xs text-gray-500">
                              <span className="truncate">{candidate.email}</span>
                              <span>Applied {format(new Date(candidate.createdAt), 'MMM d, yyyy')}</span>
                            </div>
                          </div>
                        </div>
                        <Link
                          to={`/candidates/${candidate.id}`}
                          className="text-gray-400 hover:text-gray-600 transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};