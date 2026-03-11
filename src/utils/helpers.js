import { format, parseISO } from 'date-fns';
import { fr } from 'date-fns/locale';

export const formatDate = (dateString) => {
  if (!dateString) return '';
  return format(parseISO(dateString), 'dd MMM yyyy', { locale: fr });
};

export const generateStats = (jobs) => {
  const stats = {
    total: jobs.length,
    interview: 0,
    rejected: 0,
    accepted: 0,
    applied: 0,
  };

  jobs.forEach((job) => {
    if (job.status === 'Interview') stats.interview++;
    else if (job.status === 'Rejected') stats.rejected++;
    else if (job.status === 'Accepted') stats.accepted++;
    else if (job.status === 'Applied') stats.applied++;
  });

  return stats;
};

// Colors matching our CSS variables for the charts
export const STATUS_COLORS = {
  Applied: '#64748B', // text-muted
  Interview: '#F59E0B', // warning
  Rejected: '#EF4444', // danger
  Accepted: '#22C55E', // success
};

export const STATUS_LABELS = {
  Applied: 'Postulé',
  Interview: 'Entretien',
  Rejected: 'Refusé',
  Accepted: 'Accepté',
};
