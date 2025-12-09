import React, { useState } from 'react';
import { MenuItem } from '../types';
import { ADMIN_CREDENTIALS } from '../constants';
import { Trash2, Plus, LogOut } from 'lucide-react';

interface AdminProps {
  menuItems: MenuItem[];
  setMenuItems: React.Dispatch<React.SetStateAction<MenuItem[]>>;
}

const Admin: React.FC<AdminProps> = ({ menuItems, setMenuItems }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Form State
  const [newItem, setNewItem] = useState<Partial<MenuItem>>({
    category: 'Starter',
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      setIsLoggedIn(true);
      setError('');
    } else {
      setError('Invalid credentials');
    }
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.name || !newItem.price || !newItem.description || !newItem.imageUrl) return;

    const item: MenuItem = {
      id: Date.now().toString(),
      name: newItem.name,
      description: newItem.description,
      price: Number(newItem.price),
      imageUrl: newItem.imageUrl,
      category: newItem.category as any || 'Starter',
    };

    setMenuItems([...menuItems, item]);
    setNewItem({ category: 'Starter', name: '', description: '', price: 0, imageUrl: '' });
  };

  const handleDelete = (id: string) => {
    setMenuItems(menuItems.filter(item => item.id !== id));
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-stone-950 flex items-center justify-center px-4">
        <div className="bg-stone-900 p-8 rounded-lg shadow-xl border border-stone-800 w-full max-w-md">
          <h2 className="text-2xl font-serif text-amber-500 mb-6 text-center">Admin Access</h2>
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-stone-400 mb-2 text-sm">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-stone-950 border border-stone-700 rounded p-3 text-white focus:border-amber-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-stone-400 mb-2 text-sm">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-stone-950 border border-stone-700 rounded p-3 text-white focus:border-amber-500 focus:outline-none"
              />
            </div>
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <button type="submit" className="w-full bg-amber-600 text-white py-3 rounded hover:bg-amber-700 font-bold transition-colors">
              LOGIN
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-10 border-b border-stone-800 pb-6">
          <h1 className="text-3xl font-serif text-amber-500">Menu Management</h1>
          <button 
            onClick={() => setIsLoggedIn(false)}
            className="flex items-center gap-2 text-stone-400 hover:text-white"
          >
            <LogOut className="w-5 h-5" /> Logout
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Add New Item Form */}
          <div className="bg-stone-900 p-6 rounded-lg border border-stone-800 h-fit">
            <h3 className="text-xl font-bold mb-6 text-white flex items-center gap-2">
              <Plus className="w-5 h-5 text-amber-500" /> Add New Dish
            </h3>
            <form onSubmit={handleAddItem} className="space-y-4">
              <div>
                <label className="block text-xs text-stone-500 uppercase font-bold mb-1">Name</label>
                <input
                  required
                  type="text"
                  placeholder="Dish Name"
                  value={newItem.name || ''}
                  onChange={e => setNewItem({...newItem, name: e.target.value})}
                  className="w-full bg-stone-950 border border-stone-700 rounded p-2 text-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-stone-500 uppercase font-bold mb-1">Description</label>
                <textarea
                  required
                  placeholder="Short description"
                  value={newItem.description || ''}
                  onChange={e => setNewItem({...newItem, description: e.target.value})}
                  className="w-full bg-stone-950 border border-stone-700 rounded p-2 text-white text-sm h-20 resize-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-stone-500 uppercase font-bold mb-1">Price (₹)</label>
                  <input
                    required
                    type="number"
                    placeholder="250"
                    value={newItem.price || ''}
                    onChange={e => setNewItem({...newItem, price: Number(e.target.value)})}
                    className="w-full bg-stone-950 border border-stone-700 rounded p-2 text-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-stone-500 uppercase font-bold mb-1">Category</label>
                  <select
                    value={newItem.category}
                    onChange={e => setNewItem({...newItem, category: e.target.value as any})}
                    className="w-full bg-stone-950 border border-stone-700 rounded p-2 text-white text-sm"
                  >
                    <option value="Starter">Starter</option>
                    <option value="Main Course">Main Course</option>
                    <option value="Biryani">Biryani</option>
                    <option value="Beverage">Beverage</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs text-stone-500 uppercase font-bold mb-1">Image URL</label>
                <input
                  required
                  type="url"
                  placeholder="https://..."
                  value={newItem.imageUrl || ''}
                  onChange={e => setNewItem({...newItem, imageUrl: e.target.value})}
                  className="w-full bg-stone-950 border border-stone-700 rounded p-2 text-white text-sm"
                />
              </div>
              <button type="submit" className="w-full bg-amber-600 text-white py-2 rounded hover:bg-amber-700 font-bold transition-colors mt-4">
                ADD DISH
              </button>
            </form>
          </div>

          {/* List Items */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xl font-bold mb-6 text-white">Current Menu</h3>
            <div className="bg-stone-900 rounded-lg border border-stone-800 overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-stone-950 text-stone-400 text-xs uppercase">
                  <tr>
                    <th className="p-4">Dish</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Price</th>
                    <th className="p-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-800">
                  {menuItems.map(item => (
                    <tr key={item.id} className="hover:bg-stone-800/50 transition-colors">
                      <td className="p-4 flex items-center gap-3">
                        <img src={item.imageUrl} alt="" className="w-10 h-10 rounded object-cover bg-stone-800" />
                        <span className="font-medium text-stone-200">{item.name}</span>
                      </td>
                      <td className="p-4 text-stone-400 text-sm">{item.category}</td>
                      <td className="p-4 text-amber-500 font-bold text-sm">₹{item.price}</td>
                      <td className="p-4 text-right">
                        <button 
                          onClick={() => handleDelete(item.id)}
                          className="text-red-500 hover:text-red-400 p-2 hover:bg-red-500/10 rounded"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {menuItems.length === 0 && (
                    <tr>
                      <td colSpan={4} className="p-8 text-center text-stone-500">No items in menu.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
