import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import { STATUS_COLORS, STATUS_LABELS } from '../utils/helpers';

const Charts = ({ jobs }) => {
  if (jobs.length === 0) return null;

  // Pie Chart Data (Status Distribution)
  const statusData = [
    { id: 'Applied', name: STATUS_LABELS['Applied'], value: jobs.filter(j => j.status === 'Applied').length },
    { id: 'Interview', name: STATUS_LABELS['Interview'], value: jobs.filter(j => j.status === 'Interview').length },
    { id: 'Rejected', name: STATUS_LABELS['Rejected'], value: jobs.filter(j => j.status === 'Rejected').length },
    { id: 'Accepted', name: STATUS_LABELS['Accepted'], value: jobs.filter(j => j.status === 'Accepted').length },
  ].filter(d => d.value > 0);

  // Bar Chart Data (Applications per month)
  const monthlyDataMap = {};
  jobs.forEach((job) => {
    const month = new Date(job.date).toLocaleString('fr-FR', { month: 'short' });
    if (!monthlyDataMap[month]) {
      monthlyDataMap[month] = 0;
    }
    monthlyDataMap[month]++;
  });

  const barData = Object.keys(monthlyDataMap).map((month) => ({
    name: month,
    count: monthlyDataMap[month],
  }));

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-lg mt-lg">
      <div className="card">
        <h3 className="text-lg font-semibold mb-md" style={{ color: 'var(--secondary)' }}>
          Répartition des statuts
        </h3>
        <div style={{ height: '300px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={STATUS_COLORS[entry.id]} />
                ))}
              </Pie>
              <RechartsTooltip />
              <Legend verticalAlign="bottom" height={36}/>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <h3 className="text-lg font-semibold mb-md" style={{ color: 'var(--secondary)' }}>
          Évolution des candidatures
        </h3>
        <div style={{ height: '300px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="name" stroke="var(--text-muted)" />
              <YAxis allowDecimals={false} stroke="var(--text-muted)" />
              <RechartsTooltip cursor={{ fill: 'var(--background)' }} />
              <Bar dataKey="count" fill="var(--primary)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Charts;
