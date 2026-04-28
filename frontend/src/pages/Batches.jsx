import React from 'react';
import { motion } from 'framer-motion';
import { Factory, Calendar, Clock, CheckCircle2, FlaskConical, AlertCircle, Plus, X } from 'lucide-react';
import { getBatches, createBatch, getInventory } from '../services/api';

const Batches = () => {
  const [batches, setBatches] = React.useState([]);
  const [materials, setMaterials] = React.useState([]);
  const [showModal, setShowModal] = React.useState(false);
  const [newBatch, setNewBatch] = React.useState({ 
    batchNumber: '', 
    productName: '', 
    rawMaterialsUsed: [{ materialId: '', quantity: 0 }] 
  });

  const fetchData = async () => {
    try {
      const [batchesRes, materialsRes] = await Promise.all([getBatches(), getInventory()]);
      setBatches(batchesRes.data);
      setMaterials(materialsRes.data);
    } catch (err) {
      console.error('Fetch error:', err);
    }
  };

  React.useEffect(() => {
    fetchData();
  }, []);

  const handleCreateBatch = async (e) => {
    e.preventDefault();
    try {
      await createBatch(newBatch);
      setShowModal(false);
      fetchData();
      setNewBatch({ batchNumber: '', productName: '', rawMaterialsUsed: [{ materialId: '', quantity: 0 }] });
    } catch (err) {
      alert('Error: ' + (err.response?.data?.error || err.message));
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Completed': return 'text-emerald bg-emerald/10 border-emerald/20';
      case 'In Progress': return 'text-cyan bg-cyan/10 border-cyan/20 cursor-wait';
      case 'QA Pending': return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
      default: return 'text-slate-400 bg-slate-500/10 border-slate-500/20';
    }
  };

  return (
    <div className="space-y-8 relative">
      {/* Create Batch Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-dark/80 backdrop-blur-sm">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold mb-6">Create Production Batch</h3>
            <form onSubmit={handleCreateBatch} className="space-y-4">
              <input 
                type="text" placeholder="Batch Number (e.g. BAT-001)" required
                className="w-full bg-dark border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan/50 outline-none"
                value={newBatch.batchNumber}
                onChange={(e) => setNewBatch({ ...newBatch, batchNumber: e.target.value })}
              />
              <input 
                type="text" placeholder="Product Name" required
                className="w-full bg-dark border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan/50 outline-none"
                value={newBatch.productName}
                onChange={(e) => setNewBatch({ ...newBatch, productName: e.target.value })}
              />
              
              <div className="space-y-3">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Required Materials</label>
                {newBatch.rawMaterialsUsed.map((item, index) => (
                  <div key={index} className="flex gap-3 items-center">
                    <select 
                      className="flex-1 bg-dark border border-white/10 rounded-xl px-4 py-3 text-sm outline-none"
                      value={item.materialId}
                      onChange={(e) => {
                        const updated = [...newBatch.rawMaterialsUsed];
                        updated[index].materialId = e.target.value;
                        setNewBatch({ ...newBatch, rawMaterialsUsed: updated });
                      }}
                      required
                    >
                      <option value="">Select Material</option>
                      {materials.map(m => (
                        <option key={m._id} value={m._id}>{m.materialName} ({m.quantity} {m.unit} avail.)</option>
                      ))}
                    </select>
                    <input 
                      type="number" placeholder="Qty" required
                      className="w-24 bg-dark border border-white/10 rounded-xl px-4 py-3 text-sm outline-none"
                      value={item.quantity}
                      onChange={(e) => {
                        const updated = [...newBatch.rawMaterialsUsed];
                        updated[index].quantity = Number(e.target.value);
                        setNewBatch({ ...newBatch, rawMaterialsUsed: updated });
                      }}
                    />
                    <button 
                      type="button" 
                      onClick={() => {
                        const updated = newBatch.rawMaterialsUsed.filter((_, i) => i !== index);
                        setNewBatch({ ...newBatch, rawMaterialsUsed: updated });
                      }}
                      className="text-red-400 p-2 hover:bg-red-500/10 rounded-lg"
                    ><X size={18} /></button>
                  </div>
                ))}
                <button 
                  type="button" 
                  onClick={() => setNewBatch({ ...newBatch, rawMaterialsUsed: [...newBatch.rawMaterialsUsed, { materialId: '', quantity: 0 }] })}
                  className="text-cyan text-xs font-bold flex items-center gap-1 hover:underline"
                ><Plus size={14} /> Add Another Material</button>
              </div>

              <div className="flex gap-3 pt-6">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 px-4 py-3 border border-white/10 rounded-xl text-sm font-bold">Cancel</button>
                <button type="submit" className="flex-1 px-4 py-3 bg-cyan text-dark rounded-xl text-sm font-bold">Initiate Production</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white">Production Planning & Tracking</h2>
          <p className="text-slate-400 mt-1">Manage manufacturing batches and process schedules.</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-2 self-start">
          <Factory size={20} /> Create New Batch
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 space-y-6">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Clock className="text-cyan" /> Active Production Line
          </h3>
          
          <div className="grid grid-cols-1 gap-4">
            {batches.map((batch, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="glass-card flex flex-col md:flex-row items-center gap-6 group"
              >
                <div className="w-16 h-16 rounded-2xl bg-dark border border-white/5 flex items-center justify-center text-cyan group-hover:scale-110 transition-transform">
                  <FlaskConical size={32} />
                </div>
                
                <div className="flex-1 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-cyan/70 uppercase tracking-widest">{batch.batchNumber}</span>
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase border ${getStatusColor(batch.status)}`}>
                      {batch.status}
                    </span>
                  </div>
                  <h4 className="text-xl font-bold text-white">{batch.productName}</h4>
                  
                  <div className="flex items-center gap-4 text-xs text-slate-500">
                    <div className="flex items-center gap-1">
                      <Calendar size={12} /> {new Date(batch.productionDate).toLocaleDateString()}
                    </div>
                    <div className="flex items-center gap-1">
                      <CheckCircle2 size={12} /> {batch.rawMaterialsUsed?.length || 0} Materials Used
                    </div>
                  </div>

                  <div className="pt-2">
                    <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                      <span>Process Status</span>
                      <span>{batch.status === 'Completed' ? '100%' : batch.status === 'QA Pending' ? '90%' : '50%'}</span>
                    </div>
                    <div className="h-1.5 bg-dark rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: batch.status === 'Completed' ? '100%' : batch.status === 'QA Pending' ? '90%' : '50%' }}
                        className="h-full bg-cyan shadow-[0_0_10px_rgba(34,211,238,0.5)]"
                      ></motion.div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-row md:flex-col gap-2">
                  <button className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors">
                    Manage Steps
                  </button>
                  <button className="px-4 py-2 border border-white/10 hover:border-cyan/50 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors">
                    View Details
                  </button>
                </div>
              </motion.div>
            ))}
            {batches.length === 0 && (
              <div className="text-center py-20 bg-white/5 rounded-3xl border-2 border-dashed border-white/5 text-slate-500">
                No active production batches found.
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Calendar className="text-emerald" /> Production Schedule
          </h3>
          <div className="glass-card">
            <div className="space-y-6">
              {[
                { time: '08:00 AM', event: 'Raw Material Delivery', type: 'Delivery' },
                { time: '10:30 AM', event: 'Switching to Batch X46', type: 'Setup' },
                { time: '01:00 PM', event: 'Compliance Audit - Line A', type: 'Audit' },
                { time: '04:30 PM', event: 'Quality Check - Ethanol', type: 'QC' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 relative">
                  {i !== 3 && <div className="absolute left-1.5 top-8 bottom-[-24px] w-0.5 bg-white/5"></div>}
                  <div className="w-3 h-3 bg-cyan rounded-full mt-1.5 ring-4 ring-cyan/10"></div>
                  <div>
                    <p className="text-[10px] font-bold text-cyan uppercase tracking-wider">{item.time}</p>
                    <p className="text-sm font-semibold text-slate-200">{item.event}</p>
                    <span className="text-[10px] text-slate-500 bg-white/5 px-2 py-0.5 rounded-full mt-1 inline-block">
                      {item.type}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Batches;
