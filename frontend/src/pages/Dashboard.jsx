import React from 'react';
import { motion } from 'framer-motion';
import { 
  Factory, 
  Package, 
  AlertTriangle,
  ArrowUpRight,
  Activity,
  Clock,
  TrendingUp,
  FlaskConical,
  CheckCircle2,
  Calendar,
  BarChart3
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { getInventory, getBatches, getQualityChecks } from '../services/api';

const StatCard = ({ title, value, icon, color, trend }) => (
  <div className="glass-card flex flex-col gap-4">
    <div className="flex justify-between items-start">
      <div className={`p-3 rounded-2xl ${color} bg-opacity-10`}>
        {React.cloneElement(icon, { className: color.replace('bg-', 'text-') })}
      </div>
      <div className="flex items-center gap-1 text-emerald font-medium text-sm">
        {trend} <ArrowUpRight size={14} />
      </div>
    </div>
    <div>
      <p className="text-slate-400 text-sm font-medium">{title}</p>
      <h3 className="text-3xl font-bold mt-1">{value}</h3>
    </div>
  </div>
);

const Dashboard = () => {
  const [stats, setStats] = React.useState([]);
  const [recentBatches, setRecentBatches] = React.useState([]);
  const [lowStockItems, setLowStockItems] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

  // Mock data for the chart
  const analyticsData = [
    { name: 'Jan', batches: 40, quality: 95 },
    { name: 'Feb', batches: 30, quality: 92 },
    { name: 'Mar', batches: 55, quality: 98 },
    { name: 'Apr', batches: 45, quality: 94 },
    { name: 'May', batches: 60, quality: 99 },
    { name: 'Jun', batches: 75, quality: 97 },
  ];

  const calculateStats = async () => {
    try {
      const [inv, bat, qa] = await Promise.all([getInventory(), getBatches(), getQualityChecks()]);
      
      const activeBatchesCount = bat.data.filter(b => b.status !== 'Completed').length;
      const lowStockCount = inv.data.filter(i => i.quantity < 50).length;
      const passRate = qa.data.length > 0 
        ? ((qa.data.filter(q => q.status === 'Pass').length / qa.data.length) * 100).toFixed(1)
        : '100';

      setStats([
        { title: 'Active Batches', value: activeBatchesCount, icon: <Factory />, color: 'bg-cyan', trend: '+2%' },
        { title: 'Low Stock Items', value: lowStockCount, icon: <AlertTriangle />, color: 'bg-amber-500', trend: '-1%' },
        { title: 'Total Materials', value: inv.data.length, icon: <Package />, color: 'bg-indigo-500', trend: '+4%' },
        { title: 'Pass Rate (QA)', value: `${passRate}%`, icon: <Activity />, color: 'bg-emerald', trend: '+0.5%' },
      ]);

      setRecentBatches(bat.data.slice(-4).reverse());
      setLowStockItems(inv.data.filter(i => i.quantity < 50));
    } catch (err) {
      console.error('Stats error:', err);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    calculateStats();
  }, []);

  if (loading) return <div className="flex items-center justify-center h-full">Loading Live Data...</div>;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-white">Operations Overview</h2>
        <p className="text-slate-400 mt-1">Real-time production KPIs and manufacturing telemetry.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <StatCard {...stat} />
          </motion.div>
        ))}
      </div>

      <div className="glass-card mb-8 h-[350px]">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <BarChart3 className="text-cyan" /> Production & Quality Analytics
          </h3>
          <select className="bg-dark border border-white/10 rounded-lg px-3 py-1 text-sm outline-none">
            <option>Last 6 Months</option>
            <option>Last Year</option>
          </select>
        </div>
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={analyticsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorBatches" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorQuality" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#34d399" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#34d399" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#ffffff10', borderRadius: '8px' }}
                itemStyle={{ color: '#fff' }}
              />
              <Area type="monotone" dataKey="batches" name="Production Volume" stroke="#22d3ee" strokeWidth={2} fillOpacity={1} fill="url(#colorBatches)" />
              <Area type="monotone" dataKey="quality" name="QA Pass Rate %" stroke="#34d399" strokeWidth={2} fillOpacity={1} fill="url(#colorQuality)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 space-y-6">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Clock className="text-cyan" /> Active Production Line
          </h3>
          <div className="grid grid-cols-1 gap-4">
            {recentBatches.map((batch, i) => (
              <div key={i} className="glass-card flex flex-wrap items-center gap-6 group hover:border-cyan/30 transition-all">
                <div className="w-12 h-12 rounded-xl bg-cyan/10 flex items-center justify-center text-cyan">
                  <FlaskConical size={24} />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-mono text-cyan/70 uppercase tracking-widest">{batch.batchNumber}</p>
                  <h4 className="font-bold text-white">{batch.productName}</h4>
                </div>
                <div className="hidden md:block text-right px-6 border-x border-white/5">
                  <p className="text-[10px] text-slate-500 uppercase font-bold">Status</p>
                  <p className="text-sm font-semibold text-emerald">{batch.status}</p>
                </div>
                <div className="w-full md:w-32 pt-2 md:pt-0">
                  <div className="h-1.5 bg-dark rounded-full overflow-hidden">
                    <div className="h-full bg-cyan w-3/4 shadow-[0_0_10px_rgba(34,211,238,0.5)]"></div>
                  </div>
                </div>
              </div>
            ))}
            {recentBatches.length === 0 && <p className="text-slate-500 text-center py-10">No recent activity found.</p>}
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <AlertTriangle className="text-amber-500" /> Stock Alerts
          </h3>
          <div className="glass-card divide-y divide-white/5 p-0 overflow-hidden">
            {lowStockItems.map((item, i) => (
              <div key={i} className="p-4 flex items-center justify-between hover:bg-white/[0.02] transition-all">
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></div>
                  <span className="font-medium text-sm">{item.materialName}</span>
                </div>
                <span className="text-xs font-bold text-red-400 bg-red-500/10 px-2 py-1 rounded-lg">
                  {item.quantity} {item.unit}
                </span>
              </div>
            ))}
            {lowStockItems.length === 0 && (
              <div className="p-10 text-center text-slate-500 text-sm">
                ✅ All inventory levels are optimal.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
