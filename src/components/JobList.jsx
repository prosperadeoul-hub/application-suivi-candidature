import JobCard from './JobCard';

const JobList = ({ jobs, onEditJob }) => {
  if (!jobs || jobs.length === 0) {
    return (
      <div className="card text-center mt-md" style={{ padding: 'var(--spacing-2xl)' }}>
        <h3 className="text-xl font-medium text-muted">Aucune candidature trouvée</h3>
        <p className="text-sm text-muted mt-sm">Essayez de modifier vos filtres ou ajoutez une nouvelle candidature.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md mt-lg">
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} onEdit={() => onEditJob(job)} />
      ))}
    </div>
  );
};

export default JobList;
