import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { JobProvider } from './context/JobContext';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import AddJob from './pages/AddJob';

function App() {
  return (
    <JobProvider>
      <Router>
        <div className="flex flex-col min-h-screen" style={{ minHeight: '100vh', width: '100%' }}>
          <Navbar />
          <main className="flex-1" style={{ padding: 'var(--spacing-xl) 0', flex: 1 }}>
            <div className="container" style={{ margin: '0 auto', maxWidth: '1200px' }}>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/add" element={<AddJob />} />
              </Routes>
            </div>
          </main>
        </div>
      </Router>
    </JobProvider>
  );
}

export default App;
