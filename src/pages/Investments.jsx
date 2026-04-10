import React from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from 'recharts';
import profile from '../assets/profile.png';
import { FiSearch, FiSettings } from 'react-icons/fi';
import { FaBell } from 'react-icons/fa';

const yearlyData = [
  { year: '2016', value: 5000 },
  { year: '2017', value: 22000 },
  { year: '2018', value: 15000 },
  { year: '2019', value: 38000 },
  { year: '2020', value: 20000 },
  { year: '2021', value: 29000 },
];

const monthlyData = [
  { year: '2016', value: 8000 },
  { year: '2017', value: 12000 },
  { year: '2018', value: 28000 },
  { year: '2019', value: 22000 },
  { year: '2020', value: 25000 },
  { year: '2021', value: 32000 },
];

const investments = [
  {
    id: 1,
    name: 'Apple Store',
    category: 'E-commerce, Marketplace',
    value: '$54,000',
    returnVal: '+16%',
    isPositive: true,
    bg: 'bg-[#FFE0EB]',
    iconColor: 'text-[#FF82AC]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
      </svg>
    ),
  },
  {
    id: 2,
    name: 'Samsung Mobile',
    category: 'E-commerce, Marketplace',
    value: '$25,300',
    returnVal: '-4%',
    isPositive: false,
    bg: 'bg-[#E7EDFF]',
    iconColor: 'text-[#2D60FF]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" opacity="0.3"/>
        <text x="6" y="16" fontSize="11" fontWeight="bold" fill="currentColor">G</text>
      </svg>
    ),
  },
  {
    id: 3,
    name: 'Tesla Motors',
    category: 'Electric Vehicles',
    value: '$8,200',
    returnVal: '+25%',
    isPositive: true,
    bg: 'bg-[#FFF5D9]',
    iconColor: 'text-[#FFBB38]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
        <path d="M12 2L8 7h2v4H8l4 11 4-11h-2V7h2L12 2z" />
      </svg>
    ),
  },
];

const trendingStocks = [
  { sl: '01.', name: 'Trivago', price: '$520', returnVal: '+5%',  isPositive: true },
  { sl: '02.', name: 'Canon',   price: '$480', returnVal: '+10%', isPositive: true },
  { sl: '03.', name: 'Uber Food', price: '$350', returnVal: '-3%', isPositive: false },
  { sl: '04.', name: 'Nokia',   price: '$940', returnVal: '+2%',  isPositive: true },
  { sl: '05.', name: 'Tiktok',  price: '$670', returnVal: '-12%', isPositive: false },
];

const statsCards = [
  {
    label: 'Total Invested Amount',
    value: '$150,000',
    bg: 'bg-[#DCFAF8]',
    iconColor: 'text-[#16DBCC]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14.93V18h-2v-1.07C9.39 16.57 8 15.4 8 14h2c0 .55.9 1 2 1s2-.45 2-1c0-.62-.73-1-2.35-1.37C9.58 12.18 8 11.36 8 10c0-1.4 1.39-2.57 3-2.93V6h2v1.07C14.61 7.43 16 8.6 16 10h-2c0-.55-.9-1-2-1s-2 .45-2 1c0 .62.73 1 2.35 1.37 1.97.45 3.65 1.23 3.65 2.63 0 1.4-1.39 2.57-3 2.93z" />
      </svg>
    ),
  },
  {
    label: 'Number of Investments',
    value: '1,250',
    bg: 'bg-[#FFE0EB]',
    iconColor: 'text-[#FF82AC]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z" opacity="0.4"/>
        <path d="M8 12c0-2.2 1.8-4 4-4s4 1.8 4 4" stroke="currentColor" fill="none" strokeWidth="1.5"/>
        <circle cx="12" cy="12" r="2" />
      </svg>
    ),
  },
  {
    label: 'Rate of Return',
    value: '+5.80%',
    bg: 'bg-[#E7EDFF]',
    iconColor: 'text-[#2D60FF]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
        <path d="M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46C19.54 15.03 20 13.57 20 12c0-4.42-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6 0-1.01.25-1.97.7-2.8L5.24 7.74C4.46 8.97 4 10.43 4 12c0 4.42 3.58 8 8 8v3l4-4-4-4v3z" />
      </svg>
    ),
  },
];

const formatYAxis = (value) => `$${(value / 1000).toFixed(0)},000`;

const Investments = () => {
  return (
    <div className="ml-[250px] min-h-screen bg-[#F5F7FA]">
      {/* Topbar */}
      <div className="flex items-center justify-between px-8 py-5 bg-white border-b border-gray-100">
        <h1 className="text-[28px] font-semibold text-[#343C6A]">Investments</h1>
        <div className="flex items-center gap-5">
          <div className="flex items-center bg-[#F5F7FA] rounded-full px-4 py-2 gap-2 w-64">
            <FiSearch className="text-gray-400 text-lg" />
            <input type="text" placeholder="Search for something" className="bg-transparent outline-none text-sm text-gray-400 w-full" />
          </div>
          <FiSettings className="text-[#718EBF] text-2xl cursor-pointer" />
          <div className="relative">
            <FaBell className="text-[#FE5C73] text-2xl cursor-pointer" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </div>
          <img src={profile} alt="Profile" className="w-11 h-11 rounded-full object-cover cursor-pointer" />
        </div>
      </div>

      {/* Main Content */}
      <div className="px-8 py-6 flex flex-col gap-6">

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-5">
          {statsCards.map((s, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 flex items-center gap-5 shadow-sm">
              <div className={`w-16 h-16 rounded-full ${s.bg} flex items-center justify-center flex-shrink-0 ${s.iconColor}`}>
                {s.icon}
              </div>
              <div>
                <p className="text-sm text-[#718EBF]">{s.label}</p>
                <p className="text-2xl font-bold text-[#343C6A]">{s.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="flex gap-6">
          {/* Yearly Total Investment */}
          <div className="flex-1 bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-[#343C6A] mb-4">Yearly Total Investment</h2>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={yearlyData}>
                <CartesianGrid stroke="#F0F0F0" strokeDasharray="4 4" vertical={false} />
                <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fill: '#718EBF', fontSize: 12 }} />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#718EBF', fontSize: 11 }}
                  tickFormatter={(v) => `$${(v / 1000).toFixed(0)},000`}
                  domain={[0, 40000]}
                  ticks={[0, 10000, 20000, 30000, 40000]}
                  width={65}
                />
                <Tooltip formatter={(v) => [`$${v.toLocaleString()}`, 'Investment']} />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#FFBB38"
                  strokeWidth={2.5}
                  dot={{ fill: '#FFBB38', r: 5, strokeWidth: 0 }}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Monthly Revenue */}
          <div className="flex-1 bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-[#343C6A] mb-4">Monthly Revenue</h2>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={monthlyData}>
                <CartesianGrid stroke="#F0F0F0" strokeDasharray="4 4" vertical={false} />
                <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fill: '#718EBF', fontSize: 12 }} />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#718EBF', fontSize: 11 }}
                  tickFormatter={(v) => `$${(v / 1000).toFixed(0)},000`}
                  domain={[0, 40000]}
                  ticks={[0, 10000, 20000, 30000, 40000]}
                  width={65}
                />
                <Tooltip formatter={(v) => [`$${v.toLocaleString()}`, 'Revenue']} />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#16DBCC"
                  strokeWidth={2.5}
                  dot={false}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="flex gap-6">

          {/* My Investment */}
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-[#343C6A] mb-4">My Investment</h2>
            <div className="bg-white rounded-2xl p-6 shadow-sm flex flex-col gap-5">
              {investments.map((inv) => (
                <div key={inv.id} className="flex items-center gap-5 py-1">
                  <div className={`w-14 h-14 rounded-full ${inv.bg} flex items-center justify-center flex-shrink-0 ${inv.iconColor}`}>
                    {inv.icon}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-[#343C6A]">{inv.name}</p>
                    <p className="text-xs text-[#718EBF]">{inv.category}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-bold text-[#343C6A]">{inv.value}</p>
                    <p className="text-xs text-[#718EBF]">Envestment Value</p>
                  </div>
                  <div className="text-right w-24">
                    <p className={`text-sm font-bold ${inv.isPositive ? 'text-[#16DBCC]' : 'text-[#FF4B4B]'}`}>{inv.returnVal}</p>
                    <p className="text-xs text-[#718EBF]">Return Value</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Trending Stock */}
          <div className="w-[400px]">
            <h2 className="text-xl font-semibold text-[#343C6A] mb-4">Trending Stock</h2>
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              {/* Table Header */}
              <div className="grid grid-cols-4 pb-3 border-b border-gray-100 mb-2">
                {['SL No', 'Name', 'Price', 'Return'].map((h) => (
                  <p key={h} className="text-sm font-medium text-[#718EBF]">{h}</p>
                ))}
              </div>
              {/* Table Rows */}
              {trendingStocks.map((s, i) => (
                <div
                  key={i}
                  className={`grid grid-cols-4 py-4 ${i !== trendingStocks.length - 1 ? 'border-b border-gray-50' : ''}`}
                >
                  <p className="text-sm text-[#718EBF]">{s.sl}</p>
                  <p className="text-sm font-medium text-[#343C6A]">{s.name}</p>
                  <p className="text-sm font-medium text-[#343C6A]">{s.price}</p>
                  <p className={`text-sm font-bold ${s.isPositive ? 'text-[#16DBCC]' : 'text-[#FF4B4B]'}`}>{s.returnVal}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Investments;