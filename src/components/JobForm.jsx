import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useJobs } from '../hooks/useJobs';

const JobForm = ({ existingJob }) => {
  const { addJob, updateJob } = useJobs();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    company: '',
    position: '',
    status: 'Applied',
    date: new Date().toISOString().split('T')[0], // Default to today
    location: '',
    notes: '',
  });

  useEffect(() => {
    if (existingJob) {
      setFormData({
        company: existingJob.company,
        position: existingJob.position,
        status: existingJob.status,
        date: existingJob.date,
        location: existingJob.location || '',
        notes: existingJob.notes || '',
      });
    }
  }, [existingJob]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (existingJob) {
      updateJob(existingJob.id, formData);
    } else {
      addJob(formData);
    }
    navigate('/');
  };

  return (
    <form className="card mt-lg" onSubmit={handleSubmit}>
      <h2 className="text-xl mb-md">
        {existingJob ? 'Modifier la candidature' : 'Ajouter une candidature'}
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
        <div className="form-group">
          <label htmlFor="company">Entreprise</label>
          <input
            type="text"
            id="company"
            name="company"
            value={formData.company}
            onChange={handleChange}
            required
            placeholder="ex. BCEAO"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="position">Poste</label>
          <input
            type="text"
            id="position"
            name="position"
            value={formData.position}
            onChange={handleChange}
            required
            placeholder="ex. Développeur Frontend"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="status">Statut</label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="Applied">Postulé</option>
            <option value="Interview">Entretien</option>
            <option value="Rejected">Refusé</option>
            <option value="Accepted">Accepté</option>
          </select>
        </div>
        
        <div className="form-group">
          <label htmlFor="date">Date de candidature</label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group md:col-span-2">
          <label htmlFor="location">Lieu</label>
          <input
            type="text"
            id="location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="ex. Lomé / Télétravail"
          />
        </div>

        <div className="form-group md:col-span-2">
          <label htmlFor="notes">Notes</label>
          <textarea
            id="notes"
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows={4}
            placeholder="Noms des recruteurs, impressions, etc..."
          />
        </div>
      </div>

      <div className="flex justify-end gap-sm mt-md">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => navigate('/')}
        >
          Annuler
        </button>
        <button type="submit" className="btn btn-primary">
          {existingJob ? 'Mettre à jour' : 'Ajouter'}
        </button>
      </div>
    </form>
  );
};

export default JobForm;
