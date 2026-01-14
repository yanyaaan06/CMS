'use client';

import { useState } from 'react';
import SubHeader from '@/components/SubHeader';
import { Package, Plus, AlertTriangle, Search, Pill, TrendingDown, TrendingUp } from 'lucide-react';

interface Medicine {
  id: string;
  name: string;
  genericName: string;
  category: string;
  currentStock: number;
  minStock: number;
  maxStock: number;
  unit: string;
  expiryDate: string;
  supplier: string;
  price: number;
}

const mockMedicines: Medicine[] = [
  {
    id: '1',
    name: 'Paracetamol 500mg',
    genericName: 'Acetaminophen',
    category: 'Analgesic',
    currentStock: 150,
    minStock: 50,
    maxStock: 500,
    unit: 'Tablets',
    expiryDate: '2025-12-31',
    supplier: 'PharmaCorp',
    price: 0.50,
  },
  {
    id: '2',
    name: 'Amoxicillin 250mg',
    genericName: 'Amoxicillin',
    category: 'Antibiotic',
    currentStock: 25,
    minStock: 30,
    maxStock: 200,
    unit: 'Capsules',
    expiryDate: '2025-06-30',
    supplier: 'MedSupply Inc',
    price: 2.50,
  },
  {
    id: '3',
    name: 'Ibuprofen 400mg',
    genericName: 'Ibuprofen',
    category: 'NSAID',
    currentStock: 200,
    minStock: 100,
    maxStock: 400,
    unit: 'Tablets',
    expiryDate: '2026-03-15',
    supplier: 'HealthPharm',
    price: 0.75,
  },
];

export default function InventoryPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredMedicines = mockMedicines.filter(medicine => {
    const matchesSearch = 
      medicine.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      medicine.genericName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || medicine.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const lowStockMedicines = mockMedicines.filter(m => m.currentStock <= m.minStock);
  const totalValue = mockMedicines.reduce((sum, m) => sum + (m.currentStock * m.price), 0);

  const getStockStatus = (medicine: Medicine) => {
    if (medicine.currentStock <= medicine.minStock) {
      return { status: 'low', color: 'text-red-600', bgColor: 'bg-red-50', borderColor: 'border-red-300' };
    }
    if (medicine.currentStock >= medicine.maxStock * 0.9) {
      return { status: 'high', color: 'text-green-600', bgColor: 'bg-green-50', borderColor: 'border-green-300' };
    }
    return { status: 'normal', color: 'text-blue-600', bgColor: 'bg-blue-50', borderColor: 'border-blue-300' };
  };

  return (
    <>
      <SubHeader title="Medicine Inventory & Dispensing" />
      <div className="p-8 space-y-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-[#10b981]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">Total Items</p>
                <p className="text-3xl font-bold text-[#2c3e50] mt-2">{mockMedicines.length}</p>
              </div>
              <Package className="w-8 h-8 text-[#10b981]" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-yellow-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">Low Stock</p>
                <p className="text-3xl font-bold text-yellow-600 mt-2">{lowStockMedicines.length}</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-yellow-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">Total Value</p>
                <p className="text-3xl font-bold text-blue-600 mt-2">${totalValue.toFixed(2)}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-blue-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-purple-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">Categories</p>
                <p className="text-3xl font-bold text-purple-600 mt-2">
                  {new Set(mockMedicines.map(m => m.category)).size}
                </p>
              </div>
              <Pill className="w-8 h-8 text-purple-600" />
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl font-bold text-[#2c3e50] uppercase tracking-wide">
              Medicine Inventory
            </h1>
            <button className="flex items-center gap-2 px-6 py-3 bg-[#10b981] text-white rounded-lg font-semibold hover:bg-[#0ea271] transition-colors">
              <Plus className="w-5 h-5" />
              Add Medicine
            </button>
          </div>

          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search medicines..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10b981] focus:border-transparent"
              />
            </div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10b981] focus:border-transparent"
            >
              <option value="all">All Categories</option>
              {Array.from(new Set(mockMedicines.map(m => m.category))).map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Medicine List */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-4 px-4 text-sm font-bold text-[#2c3e50] uppercase tracking-wide">
                    Medicine Name
                  </th>
                  <th className="text-left py-4 px-4 text-sm font-bold text-[#2c3e50] uppercase tracking-wide">
                    Category
                  </th>
                  <th className="text-left py-4 px-4 text-sm font-bold text-[#2c3e50] uppercase tracking-wide">
                    Stock Level
                  </th>
                  <th className="text-left py-4 px-4 text-sm font-bold text-[#2c3e50] uppercase tracking-wide">
                    Unit Price
                  </th>
                  <th className="text-left py-4 px-4 text-sm font-bold text-[#2c3e50] uppercase tracking-wide">
                    Expiry Date
                  </th>
                  <th className="text-left py-4 px-4 text-sm font-bold text-[#2c3e50] uppercase tracking-wide">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredMedicines.map((medicine) => {
                  const stockStatus = getStockStatus(medicine);
                  const stockPercentage = (medicine.currentStock / medicine.maxStock) * 100;

                  return (
                    <tr key={medicine.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                      <td className="py-4 px-4">
                        <div>
                          <p className="font-semibold text-[#2c3e50]">{medicine.name}</p>
                          <p className="text-sm text-gray-500">{medicine.genericName}</p>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                          {medicine.category}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <span className={`text-sm font-semibold ${stockStatus.color}`}>
                                {medicine.currentStock} {medicine.unit}
                              </span>
                              <span className="text-xs text-gray-500">
                                Min: {medicine.minStock} | Max: {medicine.maxStock}
                              </span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div
                                className={`h-2 rounded-full ${
                                  stockStatus.status === 'low' ? 'bg-red-500' :
                                  stockStatus.status === 'high' ? 'bg-green-500' : 'bg-blue-500'
                                }`}
                                style={{ width: `${Math.min(stockPercentage, 100)}%` }}
                              />
                            </div>
                          </div>
                          {stockStatus.status === 'low' && (
                            <AlertTriangle className="w-5 h-5 text-red-500" />
                          )}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span className="font-semibold text-[#2c3e50]">${medicine.price.toFixed(2)}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-gray-700">{medicine.expiryDate}</span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex gap-2">
                          <button className="px-3 py-1 bg-[#10b981] text-white rounded text-sm font-semibold hover:bg-[#0ea271] transition-colors">
                            Dispense
                          </button>
                          <button className="px-3 py-1 bg-blue-500 text-white rounded text-sm font-semibold hover:bg-blue-600 transition-colors">
                            Restock
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
