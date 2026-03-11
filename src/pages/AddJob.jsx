import { useLocation } from 'react-router-dom';
import JobForm from '../components/JobForm';

const AddJob = () => {
  const location = useLocation();
  const existingJob = location.state?.existingJob;

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-lg" style={{ color: 'var(--secondary)' }}>
        {existingJob ? 'Modifier la candidature' : 'Préparez votre avenir'}
      </h1>
      <JobForm existingJob={existingJob} />
    </div>
  );
};

export default AddJob;
