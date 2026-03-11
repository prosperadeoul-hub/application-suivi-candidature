import { createContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

export const JobContext = createContext();

export const JobProvider = ({ children }) => {
  const [jobs, setJobs] = useState(() => {
    const savedJobs = localStorage.getItem('jobTracker_jobs');
    if (savedJobs) {
      return JSON.parse(savedJobs);
    }
    // Return empty array if nothing in localStorage
    return [];
  });

  // Save to localStorage whenever jobs change
  useEffect(() => {
    localStorage.setItem('jobTracker_jobs', JSON.stringify(jobs));
  }, [jobs]);

  const addJob = (newJob) => {
    const job = {
      ...newJob,
      id: uuidv4(),
    };
    setJobs((prevJobs) => [job, ...prevJobs]);
  };

  const updateJob = (id, updatedJob) => {
    setJobs((prevJobs) =>
      prevJobs.map((job) => (job.id === id ? { ...job, ...updatedJob } : job))
    );
  };

  const deleteJob = (id) => {
    setJobs((prevJobs) => prevJobs.filter((job) => job.id !== id));
  };

  return (
    <JobContext.Provider value={{ jobs, addJob, updateJob, deleteJob }}>
      {children}
    </JobContext.Provider>
  );
};
