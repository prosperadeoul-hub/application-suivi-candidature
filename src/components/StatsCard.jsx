import { Briefcase, CalendarClock, CheckCircle, XCircle } from 'lucide-react';

const icons = {
  total: { icon: Briefcase, color: "var(--primary)", bg: "#E0E7FF" },
  interview: { icon: CalendarClock, color: "#D97706", bg: "#FEF3C7" },
  rejected: { icon: XCircle, color: "var(--danger)", bg: "#FEE2E2" },
  accepted: { icon: CheckCircle, color: "var(--success)", bg: "#DCFCE7" },
};

const StatsCard = ({ title, count, type }) => {
  const Icon = icons[type].icon;

  return (
    <div className="card flex items-center gap-md">
      <div 
        className="flex items-center justify-center" 
        style={{ 
          width: '60px', 
          height: '60px', 
          borderRadius: 'var(--radius-md)', 
          backgroundColor: icons[type].bg,
          color: icons[type].color
        }}
      >
        <Icon size={32} />
      </div>
      <div>
        <h3 className="text-2xl font-semibold" style={{ color: 'var(--text-main)', margin: 0 }}>
          {count}
        </h3>
        <p className="text-muted font-medium text-sm" style={{ margin: 0, textTransform: 'capitalize' }}>
          {title}
        </p>
      </div>
    </div>
  );
};

export default StatsCard;
