import { Search } from 'lucide-react';

const Filters = ({ filter, setFilter, search, setSearch }) => {
  return (
    <div className="card flex-col md:flex-row gap-md justify-between" style={{ display: 'flex' }}>
      <div className="flex-1" style={{ minWidth: '250px' }}>
        <div style={{ position: 'relative' }}>
          <Search size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-muted)' }} />
          <input
            type="text"
            placeholder="Rechercher par entreprise ou poste..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ paddingLeft: '40px' }}
          />
        </div>
      </div>
      
      <div className="flex gap-sm">
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={{ minWidth: '150px' }}
        >
          <option value="All">Tous les statuts</option>
          <option value="Applied">Postulé</option>
          <option value="Interview">Entretien</option>
          <option value="Rejected">Refusé</option>
          <option value="Accepted">Accepté</option>
        </select>
        {/* Additional filters like Date could be added here */}
      </div>
    </div>
  );
};

export default Filters;
