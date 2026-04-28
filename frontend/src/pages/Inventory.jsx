import React from 'react';
import { motion } from 'framer-motion';
import { Package, Plus, Filter, Download, MoreVertical } from 'lucide-react';
import { getInventory, addMaterial, getInventoryTransactions, updateStock } from '../services/api';


const Inventory = () => {
  const [materials, setMaterials] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [showModal, setShowModal] = React.useState(false);
  const [newMaterial, setNewMaterial] = React.useState({ materialName: '', quantity: 0, unit: 'kg', supplier: '' });
  const [transactions, setTransactions] = React.useState([]);

  const handleExport = () => {
    const headers = ['Material Name,Quantity,Unit,Supplier,Status\n'];
    const rows = materials.map(m => 
      `${m.materialName},${m.quantity},${m.unit},${m.supplier},${m.quantity < 50 ? 'Critical' : 'Normal'}`
    );
    const csvContent = "data:text/csv;charset=utf-8," + headers + rows.join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `chemcore_inventory_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
  };

  const fetchMaterialsAndTransactions = async () => {
    try {
      const [matRes, transRes] = await Promise.all([
        getInventory(),
        getInventoryTransactions()
      ]);
      setMaterials(matRes.data);
      setTransactions(transRes.data);
    } catch (err) {
      console.error('Failed to fetch data:', err);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchMaterialsAndTransactions();
  }, []);

  const handleAddMaterial = async (e) => {
    e.preventDefault();
    try {
      await addMaterial(newMaterial);
      setShowModal(false);
      fetchMaterialsAndTransactions();
      setNewMaterial({ materialName: '', quantity: 0, unit: 'kg', supplier: '' });
    } catch (err) {
      alert('Error adding material: ' + err.message);
    }
  };

  return (
    <div className="space-y-6 relative">
      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-dark/80 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card w-full max-w-md"
          >
            <h3 className="text-xl font-bold mb-6">Add New Material</h3>
            <form onSubmit={handleAddMaterial} className="space-y-4">
              <input 
                type="text" placeholder="Material Name" required
                className="w-full bg-dark border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan/50 outline-none"
                value={newMaterial.materialName}
                onChange={(e) => setNewMaterial({ ...newMaterial, materialName: e.target.value })}
              />
              <div className="flex gap-4">
                <input 
                  type="number" placeholder="Quantity" required
                  className="flex-1 bg-dark border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan/50 outline-none"
                  value={newMaterial.quantity}
                  onChange={(e) => setNewMaterial({ ...newMaterial, quantity: Number(e.target.value) })}
                />
                <select 
                  className="bg-dark border border-white/10 rounded-xl px-4 py-3 text-sm outline-none"
                  value={newMaterial.unit}
                  onChange={(e) => setNewMaterial({ ...newMaterial, unit: e.target.value })}
                >
                  <option>kg</option>
                  <option>L</option>
                  <option>ton</option>
                </select>
              </div>
              <input 
                type="text" placeholder="Supplier" required
                className="w-full bg-dark border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan/50 outline-none"
                value={newMaterial.supplier}
                onChange={(e) => setNewMaterial({ ...newMaterial, supplier: e.target.value })}
              />
              <div className="flex gap-3 pt-4">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 px-4 py-3 border border-white/10 rounded-xl text-sm font-bold hover:bg-white/5 transition-all">Cancel</button>
                <button type="submit" className="flex-1 px-4 py-3 bg-cyan text-dark rounded-xl text-sm font-bold hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] transition-all">Save Material</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white">Raw Material Inventory</h2>
          <p className="text-slate-400 mt-1">Track and manage chemical feedstock levels.</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-2 self-start">
          <Plus size={20} /> Add New Material
        </button>
      </div>


      <div className="glass-card mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-dark border border-white/10 rounded-lg text-sm text-slate-400">
              <Filter size={16} /> Filter: All Status
            </div>
            <button onClick={handleExport} className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl text-sm font-semibold transition-all">
              <Download size={16} /> Export CSV
            </button>
          </div>
          <div className="text-sm text-slate-400">
            Showing <span className="text-white font-medium">4</span> materials
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-slate-500 text-sm border-b border-white/5">
                <th className="pb-4 font-medium px-4">Material Name</th>
                <th className="pb-4 font-medium px-4">Current Stock</th>
                <th className="pb-4 font-medium px-4">Supplier</th>
                <th className="pb-4 font-medium px-4">Status</th>
                <th className="pb-4 font-medium px-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {materials.map((item, i) => (
                <tr key={i} className="group hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center text-cyan">
                        <Package size={16} />
                      </div>
                      <span className="font-medium text-slate-200">{item.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 font-mono text-cyan">
                    {item.quantity} {item.unit}
                  </td>
                  <td className="py-4 px-4 text-slate-400">{item.supplier}</td>
                  <td className="py-4 px-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      item.status === 'Normal' ? 'bg-emerald/10 text-emerald' : 
                      item.status === 'Low' ? 'bg-amber-500/10 text-amber-500' : 
                      'bg-red-500/10 text-red-400'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <button className="p-2 hover:bg-white/5 rounded-lg text-slate-500">
                      <MoreVertical size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card">
          <h3 className="text-lg font-bold mb-4">Stock Level Monitoring</h3>
          <div className="space-y-4">
            {materials.map((m, i) => (
              <div key={i}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-400">{m.name}</span>
                  <span className="text-slate-200">{((m.quantity / 2000) * 100).toFixed(0)}%</span>
                </div>
                <div className="h-1.5 bg-dark rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${m.status === 'Critical' ? 'bg-red-400 shadow-[0_0_8px_rgba(248,113,113,0.5)]' : 'bg-cyan'}`} 
                    style={{ width: `${(m.quantity / 2000) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="glass-card">
          <h3 className="text-lg font-bold mb-4">Recent Transactions</h3>
          <div className="space-y-3 overflow-y-auto max-h-60 pr-2">
            {transactions.map((t, i) => (
              <div key={i} className="flex justify-between items-center p-3 bg-white/[0.02] rounded-lg">
                <div>
                  <div className="text-sm font-medium text-white">{t.materialId?.materialName || 'Unknown Material'}</div>
                  <div className="text-xs text-slate-400">{new Date(t.date).toLocaleString()} • {t.reason}</div>
                </div>
                <div className={`text-sm font-bold ${t.type === 'STOCK_IN' ? 'text-emerald' : 'text-red-400'}`}>
                  {t.type === 'STOCK_IN' ? '+' : '-'}{Math.abs(t.quantityChange)} {t.materialId?.unit || ''}
                </div>
              </div>
            ))}
            {transactions.length === 0 && <p className="text-sm text-slate-500">No recent transactions.</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Inventory;
