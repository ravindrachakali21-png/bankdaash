import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area
} from 'recharts';
import chipWhite from '../assets/chip-white.png';
import chipBlack from '../assets/chip-black.png';
import profile from '../assets/profile.png';
import livia from '../assets/livia.png';
import randy from '../assets/randy.png';
import workman from '../assets/workman.png';
import { FiSearch, FiSettings } from 'react-icons/fi';
import { FaBell } from 'react-icons/fa';
import { IoIosSend } from 'react-icons/io';
import { FiChevronRight } from 'react-icons/fi';

const weeklyData = [
  { day: 'Sat', deposit: 200, withdraw: 450 },
  { day: 'Sun', deposit: 100, withdraw: 320 },
  { day: 'Mon', deposit: 280, withdraw: 350 },
  { day: 'Tue', deposit: 200, withdraw: 470 },
  { day: 'Wed', deposit: 150, withdraw: 130 },
  { day: 'Thu', deposit: 280, withdraw: 480 },
  { day: 'Fri', deposit: 250, withdraw: 380 },
];

const balanceData = [
  { month: 'Jul', value: 200 },
  { month: 'Aug', value: 450 },
  { month: 'Sep', value: 780 },
  { month: 'Oct', value: 300 },
  { month: 'Nov', value: 480 },
  { month: 'Dec', value: 550 },
  { month: 'Jan', value: 620 },
];

const transactions = [
  {
    id: 1,
    title: 'Deposit from my Card',
    date: '28 January 2021',
    amount: '-$850',
    color: 'text-red-500',
    bg: 'bg-[#FFF5D9]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#FFBB38]" fill="currentColor">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <path d="M2 10h20" stroke="white" strokeWidth="2" />
      </svg>
    ),
  },
  {
    id: 2,
    title: 'Deposit Paypal',
    date: '25 January 2021',
    amount: '+$2,500',
    color: 'text-green-500',
    bg: 'bg-[#E7EDFF]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#396AFF]" fill="currentColor">
        <path d="M7 4C5.3 4 4 5.3 4 7v1c0 .6.4 1 1 1h6c2.2 0 4-1.8 4-4H7z" />
        <path d="M5 11c0 .6.4 1 1 1h5c2.2 0 4-1.8 4-4H6c-.6 0-1 .4-1 1v2z" />
        <path d="M6 14c0 .6.4 1 1 1h1l1 4h2l-1-4h1c2.2 0 4-1.8 4-4H7l-1 3z" />
      </svg>
    ),
  },
  {
    id: 3,
    title: 'Jemi Wilson',
    date: '21 January 2021',
    amount: '+$5,400',
    color: 'text-green-500',
    bg: 'bg-[#DCFAF8]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#16DBCC]" fill="currentColor">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
      </svg>
    ),
  },
];

const contacts = [
  { name: 'Livia Bator', role: 'CEO', img: livia, active: true },
  { name: 'Randy Press', role: 'Director', img: randy, active: false },
  { name: 'Workman', role: 'Designer', img: workman, active: false },
];

// Pie Chart SVG
const ExpensePieChart = () => {
  const cx = 120, cy = 120, r = 100;
  const segments = [
    { percent: 30, color: '#343C6A', label: '30%', sublabel: 'Entertainment' },
    { percent: 15, color: '#FF7D00', label: '15%', sublabel: 'Bill Expense' },
    { percent: 35, color: '#2D60FF', label: '35%', sublabel: 'Others' },
    { percent: 20, color: '#FF82AC', label: '20%', sublabel: 'Investment' },
  ];

  const getCoords = (angle, radius) => ({
    x: cx + radius * Math.cos((angle * Math.PI) / 180),
    y: cy + radius * Math.sin((angle * Math.PI) / 180),
  });

  let currentAngle = -90;
  const paths = segments.map((seg) => {
    const startAngle = currentAngle;
    const endAngle = currentAngle + seg.percent * 3.6;
    const start = getCoords(startAngle, r);
    const end = getCoords(endAngle, r);
    const largeArc = seg.percent > 50 ? 1 : 0;
    const midAngle = startAngle + (seg.percent * 3.6) / 2;
    const labelPos = getCoords(midAngle, r * 0.65);
    const path = `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 1 ${end.x} ${end.y} Z`;
    currentAngle = endAngle;
    return { ...seg, path, labelPos };
  });

  return (
    <svg viewBox="0 0 240 240" className="w-full max-w-[240px] mx-auto">
      {paths.map((seg, i) => (
        <g key={i}>
          <path d={seg.path} fill={seg.color} />
          <text x={seg.labelPos.x} y={seg.labelPos.y - 6} textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">{seg.label}</text>
          <text x={seg.labelPos.x} y={seg.labelPos.y + 8} textAnchor="middle" fill="white" fontSize="7">{seg.sublabel}</text>
        </g>
      ))}
    </svg>
  );
};

const Dashboard = () => {
  return (
    <div className="ml-[250px] min-h-screen bg-[#F5F7FA]">
      {/* Topbar */}
      <div className="flex items-center justify-between px-8 py-5 bg-white border-b border-gray-100">
        <h1 className="text-[28px] font-semibold text-[#343C6A]">Overview</h1>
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
      <div className="px-8 py-6">
        <div className="flex gap-6">
          {/* Left Column */}
          <div className="flex-1 flex flex-col gap-6">

            {/* My Cards */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-[#343C6A]">My Cards</h2>
                <span className="text-[#2D60FF] font-medium cursor-pointer text-sm">See All</span>
              </div>
              <div className="flex gap-6">
                {/* Blue Card */}
                <div className="flex-1 bg-gradient-to-r from-[#2D60FF] to-[#6B8EFF] rounded-2xl p-6 text-white relative overflow-hidden min-h-[200px] flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-xs opacity-80 mb-1">Balance</p>
                      <p className="text-2xl font-bold">$5,756</p>
                    </div>
                    <img src={chipWhite} alt="chip" className="w-10 h-8 object-contain" />
                  </div>
                  <div className="flex gap-10 mt-4">
                    <div>
                      <p className="text-xs opacity-70 uppercase tracking-wider">Card Holder</p>
                      <p className="text-sm font-semibold mt-1">Eddy Cusuma</p>
                    </div>
                    <div>
                      <p className="text-xs opacity-70 uppercase tracking-wider">Valid Thru</p>
                      <p className="text-sm font-semibold mt-1">12/22</p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center mt-4">
                    <p className="text-lg font-medium tracking-widest">3778 **** **** 1234</p>
                    <div className="flex -space-x-3">
                      <div className="w-8 h-8 rounded-full bg-white opacity-60"></div>
                      <div className="w-8 h-8 rounded-full bg-white opacity-40"></div>
                    </div>
                  </div>
                </div>

                {/* White Card */}
                <div className="flex-1 bg-white rounded-2xl p-6 border border-gray-100 relative overflow-hidden min-h-[200px] flex flex-col justify-between shadow-sm">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-xs text-gray-400 mb-1">Balance</p>
                      <p className="text-2xl font-bold text-[#343C6A]">$5,756</p>
                    </div>
                    <img src={chipBlack} alt="chip" className="w-10 h-8 object-contain" />
                  </div>
                  <div className="flex gap-10 mt-4">
                    <div>
                      <p className="text-xs text-gray-400 uppercase tracking-wider">Card Holder</p>
                      <p className="text-sm font-semibold text-[#343C6A] mt-1">Eddy Cusuma</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 uppercase tracking-wider">Valid Thru</p>
                      <p className="text-sm font-semibold text-[#343C6A] mt-1">12/22</p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center mt-4">
                    <p className="text-lg font-medium tracking-widest text-[#343C6A]">3778 **** **** 1234</p>
                    <div className="flex -space-x-3">
                      <div className="w-8 h-8 rounded-full bg-gray-300 opacity-60"></div>
                      <div className="w-8 h-8 rounded-full bg-gray-400 opacity-40"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Weekly Activity */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-[#343C6A]">Weekly Activity</h2>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-[#16DBCC] inline-block"></span>Diposit</span>
                  <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-[#2D60FF] inline-block"></span>Withdraw</span>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={weeklyData} barCategoryGap="30%" barGap={4}>
                  <CartesianGrid vertical={false} stroke="#F0F0F0" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#718EBF', fontSize: 13 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#718EBF', fontSize: 12 }} domain={[0, 500]} ticks={[0, 100, 200, 300, 400, 500]} />
                  <Tooltip />
                  <Bar dataKey="withdraw" fill="#2D60FF" radius={[10, 10, 10, 10]} />
                  <Bar dataKey="deposit" fill="#16DBCC" radius={[10, 10, 10, 10]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Quick Transfer */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-[#343C6A] mb-5">Quick Transfer</h2>
              <div className="flex items-center gap-4 mb-6">
                {contacts.map((c, i) => (
                  <div key={i} className={`flex flex-col items-center gap-2 cursor-pointer`}>
                    <img src={c.img} alt={c.name} className={`w-14 h-14 rounded-full object-cover border-2 ${c.active ? 'border-[#2D60FF]' : 'border-transparent'}`} />
                    <p className={`text-sm font-semibold ${c.active ? 'text-[#343C6A]' : 'text-gray-400'}`}>{c.name}</p>
                    <p className={`text-xs ${c.active ? 'text-[#2D60FF]' : 'text-gray-400'}`}>{c.role}</p>
                  </div>
                ))}
                <div className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center cursor-pointer ml-2">
                  <FiChevronRight className="text-gray-400" />
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-gray-400 text-sm">Write Amount</span>
                <div className="flex flex-1 items-center bg-[#EDF1F7] rounded-full overflow-hidden">
                  <input
                    type="text"
                    defaultValue="525.50"
                    className="flex-1 bg-transparent px-5 py-3 outline-none text-[#343C6A] text-sm"
                  />
                  <button className="bg-[#2D60FF] text-white px-6 py-3 flex items-center gap-2 rounded-full text-sm font-medium">
                    Send <IoIosSend className="text-lg" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="w-[350px] flex flex-col gap-6">

            {/* Recent Transactions */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-[#343C6A] mb-4">Recent Transaction</h2>
              <div className="flex flex-col gap-4">
                {transactions.map((t) => (
                  <div key={t.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-full ${t.bg} flex items-center justify-center`}>
                        {t.icon}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#343C6A]">{t.title}</p>
                        <p className="text-xs text-gray-400">{t.date}</p>
                      </div>
                    </div>
                    <span className={`text-sm font-bold ${t.color}`}>{t.amount}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Expense Statistics */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-[#343C6A] mb-4">Expense Statistics</h2>
              <ExpensePieChart />
            </div>

            {/* Balance History */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-[#343C6A] mb-4">Balance History</h2>
              <ResponsiveContainer width="100%" height={160}>
                <AreaChart data={balanceData}>
                  <defs>
                    <linearGradient id="balanceGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2D60FF" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#2D60FF" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} stroke="#F0F0F0" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#718EBF', fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#718EBF', fontSize: 11 }} domain={[0, 800]} ticks={[0, 200, 400, 600, 800]} />
                  <Tooltip />
                  <Area type="monotone" dataKey="value" stroke="#2D60FF" strokeWidth={2.5} fill="url(#balanceGrad)" dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;