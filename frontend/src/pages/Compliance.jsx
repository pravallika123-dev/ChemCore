import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, FileText, AlertCircle, Search, Plus, Calendar, User, CheckCircle } from 'lucide-react';
import { getComplianceRecords, addComplianceRecord } from '../services/api';

const Compliance = () => {
  const [logs, setLogs] = React.useState([]);
  const [showModal, setShowModal] = React.useState(false);
  const [loading, setLoading] = React.useState(true);
  const [newRecord, setNewRecord] = React.useState({
    type: 'Safety Audit',
    description: '',
    status: 'Compliant',
    reportedBy: ''
  });

  const fetchData = async () => {
    try {
      const { data } = await getComplianceRecords();
      setLogs(data);
    } catch (err) {
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addComplianceRecord(newRecord);
      setShowModal(false);
      fetchData();
      setNewRecord({ type: 'Safety Audit', description: '', status: 'Compliant', reportedBy: '' });
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  return (
    <div className="space-y-8 relative">
      {/* Compliance Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-dark/80 backdrop-blur-sm">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="glass-card w-full max-w-md">
            <h3 className="text-xl font-bold mb-6 text-white">Add Regulatory Record</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <select 
                className="w-full bg-dark border border-white/10 rounded-xl px-4 py-3 text-sm outline-none text-white"
                value={newRecord.type}
                onChange={(e) => setNewRecord({ ...newRecord, type: e.target.value })}
              >
                <option>Safety Audit</option>
                <option>Environmental Policy</option>
                <option>Chemical Handling</option>
                <option>Disposal Log</option>
              </select>
              <textarea 
                placeholder="Incident/Check Description" required
                className="w-full bg-dark border border-white/10 rounded-xl px-4 py-3 text-sm outline-none text-white h-24"
                value={newRecord.description}
                onChange={(e) => setNewRecord({ ...newRecord, description: e.target.value })}
              />
              <input 
                type="text" placeholder="Reporting Officer" required
                className="w-full bg-dark border border-white/10 rounded-xl px-4 py-3 text-sm outline-none text-white"
                value={newRecord.reportedBy}
                onChange={(e) => setNewRecord({ ...newRecord, reportedBy: e.target.value })}
              />
              <select 
                className="w-full bg-dark border border-white/10 rounded-xl px-4 py-3 text-sm outline-none text-white"
                value={newRecord.status}
                onChange={(e) => setNewRecord({ ...newRecord, status: e.target.value })}
              >
                <option value="Compliant">Compliant</option>
                <option value="Non-Compliant">Non-Compliant</option>
                <option value="Under Review">Under Review</option>
              </select>
              <div className="flex gap-3 pt-4">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 px-4 py-3 border border-white/10 rounded-xl text-sm font-bold text-white">Cancel</button>
                <button type="submit" className="flex-1 px-4 py-3 bg-cyan text-dark rounded-xl text-sm font-bold">Log Record</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white">Regulatory Compliance</h2>
          <p className="text-slate-400 mt-1">Audit logs, safety certificates, and industrial standards monitoring.</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-2 self-start">
          <Plus size={20} /> Add Safety Record
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <div className="glass-card">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold flex items-center gap-2 text-white">
              <ShieldCheck className="text-emerald" /> Audit History
            </h3>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
              <input 
                type="text" 
                placeholder="Search logs..." 
                className="bg-dark border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm focus:border-cyan/50 focus:outline-none text-white"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="pb-4 text-xs font-bold text-slate-500 uppercase tracking-widest px-4">Date</th>
                  <th className="pb-4 text-xs font-bold text-slate-500 uppercase tracking-widest px-4">Type</th>
                  <th className="pb-4 text-xs font-bold text-slate-500 uppercase tracking-widest px-4">Description</th>
                  <th className="pb-4 text-xs font-bold text-slate-500 uppercase tracking-widest px-4">By</th>
                  <th className="pb-4 text-xs font-bold text-slate-500 uppercase tracking-widest px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {logs.map((log, i) => (
                  <tr key={i} className="group hover:bg-white/[0.02] transition-all">
                    <td className="py-4 px-4 text-sm text-slate-400 whitespace-nowrap">
                      {new Date(log.date).toLocaleDateString()}
                    </td>
                    <td className="py-4 px-4 font-bold text-white whitespace-nowrap">{log.type}</td>
                    <td className="py-4 px-4 text-sm text-slate-300 max-w-xs truncate">{log.description}</td>
                    <td className="py-4 px-4 text-sm text-slate-400">{log.reportedBy}</td>
                    <td className="py-4 px-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                        log.status === 'Compliant' ? 'bg-emerald/10 text-emerald' : 
                        log.status === 'Non-Compliant' ? 'bg-red-500/10 text-red-500' : 
                        'bg-amber-500/10 text-amber-500'
                      }`}>
                        {log.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {logs.length === 0 && <p className="text-center py-10 text-slate-500">No compliance records found.</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Compliance;
