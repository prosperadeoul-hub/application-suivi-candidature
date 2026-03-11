import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useJobs } from '../hooks/useJobs';
import { generateStats } from '../utils/helpers';
import StatsCard from '../components/StatsCard';
import Filters from '../components/Filters';
import Charts from '../components/Charts';
import JobList from '../components/JobList';

const Dashboard = () => {
  const { jobs } = useJobs();
  const navigate = useNavigate();
  
  const [filterMode, setFilterMode] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Derived state
  const stats = useMemo(() => generateStats(jobs), [jobs]);

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchSearch = 
        job.company.toLowerCase().includes(searchQuery.toLowerCase()) || 
        job.position.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchFilter = filterMode === 'All' || job.status === filterMode;

      return matchSearch && matchFilter;
    });
  }, [jobs, searchQuery, filterMode]);

  const handleEditJob = (job) => {
    // We pass the job details via navigation state
    navigate('/add', { state: { existingJob: job } });
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-lg" style={{ color: 'var(--secondary)' }}>
        Bon retour!
      </h1>

      {/* Stats Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-md mb-lg">
        <StatsCard title="Candidatures Totales" count={stats.total} type="total" />
        <StatsCard title="Entretiens en attente" count={stats.interview} type="interview" />
        <StatsCard title="Candidatures Refusées" count={stats.rejected} type="rejected" />
        <StatsCard title="Offres Acceptées" count={stats.accepted} type="accepted" />
      </div>

      {/* Visualizations */}
      <Charts jobs={jobs} />

      {/* Divider */}
      <div className="my-xl" style={{ borderTop: '1px solid var(--border)', margin: 'var(--spacing-xl) 0' }}></div>

      <div className="flex justify-between items-center mb-md">
        <h2 className="text-xl font-semibold" style={{ color: 'var(--secondary)' }}>
          Candidatures récentes
        </h2>
      </div>

      {/* Filters */}
      <Filters 
        filter={filterMode} 
        setFilter={setFilterMode} 
        search={searchQuery} 
        setSearch={setSearchQuery} 
      />

      {/* Jobs List Grid */}
      <JobList jobs={filteredJobs} onEditJob={handleEditJob} />
    </div>
  );
};

export default Dashboard;
