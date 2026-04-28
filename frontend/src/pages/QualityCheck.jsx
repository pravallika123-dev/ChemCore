import React from 'react';
import { motion } from 'framer-motion';
import { ClipboardCheck, ShieldCheck, ShieldAlert, Thermometer, Droplets, FlaskConical, Search, Plus } from 'lucide-react';
import { getQualityChecks, addQualityCheck, getBatches } from '../services/api';

const QualityCheck = () => {
  const [checks, setChecks] = React.useState([]);
  const [batches, setBatches] = React.useState([]);
  const [showModal, setShowModal] = React.useState(false);
  const [newCheck, setNewCheck] = React.useState({ 
    batchId: '', 
    inspectorName: '', 
    status: 'Pass',
    testResults: { temperature: '', purity: '', composition: '', other: '' } 
  });

  const fetchData = async () => {
    try {
      const [checksRes, batchesRes] = await Promise.all([getQualityChecks(), getBatches()]);
      setChecks(checksRes.data);
      setBatches(batchesRes.data.filter(b => b.status === 'QA Pending' || b.status === 'In Progress'));
    } catch (err) {
      console.error('Fetch error:', err);
    }
  };

  React.useEffect(() => {
    fetchData();
  }, []);

  const handleAddCheck = async (e) => {
    e.preventDefault();
    try {
      await addQualityCheck(newCheck);
      setShowModal(false);
      fetchData();
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  return (
    <div className="space-y-8 relative">
      {/* QA Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-dark/80 backdrop-blur-sm">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="glass-card w-full max-w-md">
            <h3 className="text-xl font-bold mb-6">Record Quality Inspection</h3>
            <form onSubmit={handleAddCheck} className="space-y-4">
              <select 
                className="w-full bg-dark border border-white/10 rounded-xl px-4 py-3 text-sm outline-none"
                value={newCheck.batchId}
                onChange={(e) => setNewCheck({ ...newCheck, batchId: e.target.value })}
                required
              >
                <option value="">Select Batch to Inspect</option>
                {batches.map(b => (
                  <option key={b._id} value={b._id}>{b.batchNumber} - {b.productName}</option>
                ))}
              </select>
              <input 
                type="text" placeholder="Inspector Name" required
                className="w-full bg-dark border border-white/10 rounded-xl px-4 py-3 text-sm outline-none"
                value={newCheck.inspectorName}
                onChange={(e) => setNewCheck({ ...newCheck, inspectorName: e.target.value })}
              />
              <div className="grid grid-cols-2 gap-4">
                <input 
                  type="text" placeholder="Temp (°C)"
                  className="bg-dark border border-white/10 rounded-xl px-4 py-3 text-sm outline-none"
                  value={newCheck.testResults.temperature}
                  onChange={(e) => setNewCheck({ ...newCheck, testResults: { ...newCheck.testResults, temperature: e.target.value }})}
                />
                <input 
                  type="text" placeholder="Purity (%)"
                  className="bg-dark border border-white/10 rounded-xl px-4 py-3 text-sm outline-none"
                  value={newCheck.testResults.purity}
                  onChange={(e) => setNewCheck({ ...newCheck, testResults: { ...newCheck.testResults, purity: e.target.value }})}
                />
              </div>
              <select 
                className="w-full bg-dark border border-white/10 rounded-xl px-4 py-3 text-sm outline-none"
                value={newCheck.status}
                onChange={(e) => setNewCheck({ ...newCheck, status: e.target.value })}
              >
                <option value="Pass">PASS</option>
                <option value="Fail">FAIL</option>
              </select>
              <div className="flex gap-3 pt-4">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 px-4 py-3 border border-white/10 rounded-xl text-sm font-bold">Cancel</button>
                <button type="submit" className="flex-1 px-4 py-3 bg-cyan text-dark rounded-xl text-sm font-bold">Submit Results</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white">Quality Control & Inspection</h2>
          <p className="text-slate-400 mt-1">Testing and inspection logs for chemical batch production.</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-2 self-start">
          <Plus size={20} /> Perform New Inspection
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="glass-card flex items-center gap-4 border-l-4 border-emerald">
          <div className="p-3 bg-emerald/10 rounded-xl text-emerald">
            <ShieldCheck size={28} />
          </div>
          <div>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Pass Rate</p>
            <h4 className="text-2xl font-bold">92.4%</h4>
          </div>
        </div>
        <div className="glass-card flex items-center gap-4 border-l-4 border-red-500">
          <div className="p-3 bg-red-500/10 rounded-xl text-red-500">
            <ShieldAlert size={28} />
          </div>
          <div>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Rejections</p>
            <h4 className="text-2xl font-bold">12</h4>
          </div>
        </div>
        <div className="glass-card flex items-center gap-4 border-l-4 border-cyan">
          <div className="p-3 bg-cyan/10 rounded-xl text-cyan">
            <Thermometer size={28} />
          </div>
          <div>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Active Monitoring</p>
            <h4 className="text-2xl font-bold">08 Lines</h4>
          </div>
        </div>
      </div>

      <div className="glass-card">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <FlaskConical className="text-cyan" /> Inspection History
          </h3>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
            <input 
              type="text" 
              placeholder="Filter by Batch ID..." 
              className="bg-dark border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm focus:border-cyan/50 focus:outline-none"
            />
          </div>
        </div>

        <div className="space-y-4">
          {checks.map((ins, i) => (
            <div key={i} className="p-6 bg-white/[0.03] border border-white/5 rounded-2xl flex flex-col lg:flex-row lg:items-center gap-6 group hover:border-white/20 transition-all">
              <div className="flex items-center gap-4 min-w-[150px]">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${ins.status === 'Pass' ? 'bg-emerald/10 text-emerald' : 'bg-red-500/10 text-red-500'}`}>
                  {ins.status === 'Pass' ? <ShieldCheck /> : <ShieldAlert />}
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-tight">{ins._id.slice(-6)}</p>
                  <p className="font-bold text-slate-200">{ins.batchId?.batchNumber || 'N/A'}</p>
                </div>
              </div>

              <div className="flex-1 border-y lg:border-y-0 lg:border-x border-white/5 px-0 lg:px-6 py-4 lg:py-0 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="flex flex-col gap-1 text-center lg:text-left">
                  <span className="text-[10px] text-slate-500 uppercase font-bold">Temperature</span>
                  <span className="text-sm font-medium flex items-center justify-center lg:justify-start gap-1"><Thermometer size={14} className="text-cyan" /> {ins.testResults.temperature || 'N/A'}</span>
                </div>
                <div className="flex flex-col gap-1 text-center lg:text-left">
                  <span className="text-[10px] text-slate-500 uppercase font-bold">Purity</span>
                  <span className="text-sm font-medium flex items-center justify-center lg:justify-start gap-1"><Droplets size={14} className="text-indigo-400" /> {ins.testResults.purity || 'N/A'}</span>
                </div>
                <div className="flex flex-col gap-1 text-center lg:text-left">
                  <span className="text-[10px] text-slate-500 uppercase font-bold">Status</span>
                  <span className="text-sm font-medium">{ins.status}</span>
                </div>
                <div className="flex flex-col gap-1 text-center lg:text-left">
                  <span className="text-[10px] text-slate-500 uppercase font-bold">Inspector</span>
                  <span className="text-sm font-medium">{ins.inspectorName}</span>
                </div>
              </div>

              <div className="flex flex-row md:flex-col lg:items-end justify-between items-center gap-2 font-mono">
                <span className="text-xs text-slate-500">{new Date(ins.inspectionDate).toLocaleDateString()}</span>
                <button className="text-xs text-cyan hover:underline font-bold px-4 py-2 bg-cyan/5 rounded-lg">
                  View Full Report
                </button>
              </div>
            </div>
          ))}
          {checks.length === 0 && (
            <div className="text-center py-10 text-slate-500 border-2 border-dashed border-white/5 rounded-2xl">
              No quality inspections recorded yet.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QualityCheck;
