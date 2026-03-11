import { Calendar, Building, MapPin, MoreVertical } from 'lucide-react';
import { formatDate, STATUS_LABELS } from '../utils/helpers';
import { useJobs } from '../hooks/useJobs';

const JobCard = ({ job, onEdit }) => {
  const { deleteJob } = useJobs();

  const handleDelete = () => {
    if (window.confirm(`Êtes-vous sûr de vouloir supprimer la candidature pour ${job.company} ?`)) {
      deleteJob(job.id);
    }
  };

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="flex gap-sm items-center">
          <div 
            className="flex justify-center items-center text-xl font-semibold"
            style={{ 
              width: '48px', height: '48px', 
              backgroundColor: 'var(--primary)', color: 'white', 
              borderRadius: 'var(--radius-md)' 
            }}
          >
            {job.company.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 className="text-lg" style={{ margin: 0 }}>{job.position}</h3>
            <p className="text-muted text-sm" style={{ margin: 0 }}>{job.company}</p>
          </div>
        </div>
        <span className={`badge badge-${job.status.toLowerCase()}`}>
          {STATUS_LABELS[job.status]}
        </span>
      </div>

      {/* Body */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-sm text-sm" style={{ padding: 'var(--spacing-sm) 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="flex items-center gap-sm text-muted">
          <Calendar size={16} />
          {formatDate(job.date)}
        </div>
        <div className="flex items-center gap-sm text-muted">
          <Building size={16} />
          {job.location || 'Télétravail'}
        </div>
      </div>
      
      {job.notes && (
        <div className="text-sm text-muted truncate">
          <strong>Notes : </strong>{job.notes}
        </div>
      )}

      {/* Footer / Actions */}
      <div className="flex gap-sm justify-end">
        <button className="btn btn-secondary text-sm" style={{ padding: '0.3rem 0.6rem' }} onClick={() => onEdit(job)}>
          Modifier
        </button>
        <button className="btn btn-danger text-sm" style={{ padding: '0.3rem 0.6rem' }} onClick={handleDelete}>
          Supprimer
        </button>
      </div>
    </div>
  );
};

export default JobCard;
