import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from 'recharts';
import chipWhite from '../assets/chip-white.png';
import profile from '../assets/profile.png';
import { FiSearch, FiSettings } from 'react-icons/fi';
import { FaBell } from 'react-icons/fa';

const weeklyData = [
  { day: 'Sat',  debit: 420, credit: 300 },
  { day: 'Sun',  debit: 280, credit: 380 },
  { day: 'Mon',  debit: 300, credit: 350 },
  { day: 'Tue',  debit: 480, credit: 300 },
  { day: 'Wed',  debit: 320, credit: 420 },
  { day: 'Thu',  debit: 350, credit: 280 },
  { day: 'Fri',  debit: 260, credit: 430 },
];

const lastTransactions = [
  {
    id: 1,
    title: 'Spotify Subscription',
    date: '25 Jan 2021',
    type: 'Shopping',
    card: '1234 ****',
    status: 'Pending',
    amount: '-$150',
    isCredit: false,
    bg: 'bg-[#DCFAF8]',
    iconColor: 'text-[#16DBCC]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
        <circle cx="12" cy="12" r="10" opacity="0.2" />
        <path d="M8 12c0-2.2 1.8-4 4-4s4 1.8 4 4-1.8 4-4 4-4-1.8-4-4z" />
        <path d="M6 9c1.5-2.5 4-4 6-4" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <path d="M6 15c1.5 2.5 4 4 6 4" stroke="currentColor" strokeWidth="1.5" fill="none" />
      </svg>
    ),
  },
  {
    id: 2,
    title: 'Mobile Service',
    date: '25 Jan 2021',
    type: 'Service',
    card: '1234 ****',
    status: 'Completed',
    amount: '-$340',
    isCredit: false,
    bg: 'bg-[#E7EDFF]',
    iconColor: 'text-[#2D60FF]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
        <path d="M6 3h12a1 1 0 011 1v16a1 1 0 01-1 1H6a1 1 0 01-1-1V4a1 1 0 011-1z" opacity="0.2"/>
        <path d="M9 7h6M9 11h6M9 15h4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        <circle cx="12" cy="19" r="1" />
      </svg>
    ),
  },
  {
    id: 3,
    title: 'Emilly Wilson',
    date: '25 Jan 2021',
    type: 'Transfer',
    card: '1234 ****',
    status: 'Completed',
    amount: '+$780',
    isCredit: true,
    bg: 'bg-[#FFE0EB]',
    iconColor: 'text-[#FF82AC]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
        <circle cx="12" cy="8" r="4" opacity="0.3" />
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" opacity="0.3" />
        <circle cx="12" cy="8" r="3" />
        <path d="M5 20c0-3.3 3.1-6 7-6s7 2.7 7 6" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
];

const invoices = [
  {
    id: 1,
    name: 'Apple Store',
    time: '5h ago',
    amount: '$450',
    bg: 'bg-[#DCFAF8]',
    iconColor: 'text-[#16DBCC]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
      </svg>
    ),
  },
  {
    id: 2,
    name: 'Michael',
    time: '2 days ago',
    amount: '$160',
    bg: 'bg-[#FFF5D9]',
    iconColor: 'text-[#FFBB38]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
        <circle cx="12" cy="8" r="4" opacity="0.4"/>
        <path d="M5 20c0-3.3 3.1-6 7-6s7 2.7 7 6" fill="none" stroke="currentColor" strokeWidth="1.8"/>
      </svg>
    ),
  },
  {
    id: 3,
    name: 'Playstation',
    time: '5 days ago',
    amount: '$1085',
    bg: 'bg-[#E7EDFF]',
    iconColor: 'text-[#2D60FF]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
        <path d="M8.985 2.596v17.548l3.915 1.261V6.688c0-.69.304-1.151.794-.996.636.199.76.792.76 1.481v5.375c2.441-1.193 4.362-.103 4.362 3.103 0 3.291-2.062 4.693-4.962 5.009l-.367.13V17.9l2.368-.805c.949-.307 1.12-.928 1.12-1.466 0-.54-.171-1.222-1.12-1.109l-2.368.348V2.974s-2.413-.621-4.502-.378z" opacity="0.4"/>
        <path d="M2 17.232l3.473-1.03V3.5L2 4.5v12.732z"/>
      </svg>
    ),
  },
  {
    id: 4,
    name: 'William',
    time: '10 days ago',
    amount: '$90',
    bg: 'bg-[#FFE0EB]',
    iconColor: 'text-[#FF82AC]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
        <circle cx="12" cy="8" r="4" opacity="0.4"/>
        <path d="M5 20c0-3.3 3.1-6 7-6s7 2.7 7 6" fill="none" stroke="currentColor" strokeWidth="1.8"/>
      </svg>
    ),
  },
];

const statsCards = [
  {
    label: 'My Balance',
    value: '$12,750',
    bg: 'bg-[#FFF5D9]',
    iconColor: 'text-[#FFBB38]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14.93V18h-2v-1.07C9.39 16.57 8 15.4 8 14h2c0 .55.9 1 2 1s2-.45 2-1c0-.62-.73-1-2.35-1.37C9.58 12.18 8 11.36 8 10c0-1.4 1.39-2.57 3-2.93V6h2v1.07C14.61 7.43 16 8.6 16 10h-2c0-.55-.9-1-2-1s-2 .45-2 1c0 .62.73 1 2.35 1.37 1.97.45 3.65 1.23 3.65 2.63 0 1.4-1.39 2.57-3 2.93z"/>
      </svg>
    ),
  },
  {
    label: 'Income',
    value: '$5,600',
    bg: 'bg-[#E7EDFF]',
    iconColor: 'text-[#2D60FF]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
        <path d="M20 4H4c-1.11 0-2 .89-2 2v12c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z" opacity="0.4"/>
        <path d="M9 14l2 2 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    label: 'Expense',
    value: '$3,460',
    bg: 'bg-[#FFE0EB]',
    iconColor: 'text-[#FF82AC]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
        <path d="M20 4H4c-1.11 0-2 .89-2 2v12c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z" opacity="0.4"/>
        <path d="M6 14h4M6 17h8" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    label: 'Total Saving',
    value: '$7,920',
    bg: 'bg-[#DCFAF8]',
    iconColor: 'text-[#16DBCC]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
        <path d="M19.83 7.5l-2.27-2.27c.07-.42.18-.81.18-1.23C17.74 2.01 15.73 0 13.24 0 11.5 0 10 1.01 9.22 2.49L5 6.75H2v13h3l4.07 2.35c.42.24.89.38 1.37.38.82 0 1.59-.33 2.17-.87l8.39-8.39V7.5h-1.17zm-9.54 12.1L6 17.53V8.25l4.54-4.54c.34-.69 1.04-1.16 1.85-1.16 1.13 0 2.06.93 2.06 2.06 0 .34-.1.64-.22.93L12 8.25h5.83v1.09l-7.54 10.26z" opacity="0.4"/>
        <path d="M9.5 13.5l2 2 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

const Accounts = () => {
  return (
    <div className="ml-[250px] min-h-screen bg-[#F5F7FA]">
      {/* Topbar */}
      <div className="flex items-center justify-between px-8 py-5 bg-white border-b border-gray-100">
        <h1 className="text-[28px] font-semibold text-[#343C6A]">Accounts</h1>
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
        <div className="grid grid-cols-4 gap-5">
          {statsCards.map((s, i) => (
            <div key={i} className="bg-white rounded-2xl p-5 flex items-center gap-4 shadow-sm">
              <div className={`w-14 h-14 rounded-full ${s.bg} flex items-center justify-center flex-shrink-0 ${s.iconColor}`}>
                {s.icon}
              </div>
              <div>
                <p className="text-sm text-[#718EBF]">{s.label}</p>
                <p className="text-2xl font-bold text-[#343C6A]">{s.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Middle Row */}
        <div className="flex gap-6">

          {/* Last Transaction */}
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-[#343C6A] mb-4">Last Transaction</h2>
            <div className="bg-white rounded-2xl p-6 shadow-sm flex flex-col gap-5">
              {lastTransactions.map((t) => (
                <div key={t.id} className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full ${t.bg} flex items-center justify-center flex-shrink-0 ${t.iconColor}`}>
                    {t.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-[#343C6A]">{t.title}</p>
                    <p className="text-xs text-[#718EBF]">{t.date}</p>
                  </div>
                  <p className="text-sm text-[#718EBF] w-20 text-center">{t.type}</p>
                  <p className="text-sm text-[#718EBF] w-20 text-center">{t.card}</p>
                  <p className={`text-sm w-24 text-center ${t.status === 'Pending' ? 'text-[#FE9A22]' : 'text-[#718EBF]'}`}>{t.status}</p>
                  <p className={`text-sm font-bold w-16 text-right ${t.isCredit ? 'text-[#16DBCC]' : 'text-[#FF4B4B]'}`}>{t.amount}</p>
                </div>
              ))}
            </div>
          </div>

          {/* My Card */}
          <div className="w-[320px]">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-[#343C6A]">My Card</h2>
              <span className="text-[#343C6A] font-medium text-sm cursor-pointer">See All</span>
            </div>
            <div className="bg-gradient-to-br from-[#2D60FF] to-[#6B8EFF] rounded-2xl p-6 text-white flex flex-col justify-between min-h-[200px]">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-xs opacity-70 mb-1">Balance</p>
                  <p className="text-2xl font-bold">$5,756</p>
                </div>
                <img src={chipWhite} alt="chip" className="w-10 h-8 object-contain" />
              </div>
              <div className="flex gap-10 mt-4">
                <div>
                  <p className="text-[10px] opacity-60 uppercase tracking-wider">Card Holder</p>
                  <p className="text-sm font-semibold mt-0.5">Eddy Cusuma</p>
                </div>
                <div>
                  <p className="text-[10px] opacity-60 uppercase tracking-wider">Valid Thru</p>
                  <p className="text-sm font-semibold mt-0.5">12/22</p>
                </div>
              </div>
              <div className="flex justify-between items-center mt-4">
                <p className="text-base font-medium tracking-widest">3778 **** **** 1234</p>
                <div className="flex -space-x-3">
                  <div className="w-8 h-8 rounded-full bg-white opacity-60"></div>
                  <div className="w-8 h-8 rounded-full bg-white opacity-40"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="flex gap-6">

          {/* Debit & Credit Overview */}
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-[#343C6A] mb-4">Debit & Credit Overview</h2>
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-[#718EBF]">
                  <span className="text-[#343C6A] font-semibold">$7,560</span> Debited &amp;{' '}
                  <span className="text-[#343C6A] font-semibold">$5,420</span> Credited in this Week
                </p>
                <div className="flex items-center gap-4 text-sm text-[#718EBF]">
                  <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-[#2D60FF] inline-block"></span>Debit</span>
                  <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-[#FFBB38] inline-block"></span>Credit</span>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={weeklyData} barCategoryGap="30%" barGap={4}>
                  <CartesianGrid vertical={false} stroke="#F0F0F0" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#718EBF', fontSize: 13 }} />
                  <YAxis hide />
                  <Tooltip />
                  <Bar dataKey="debit" fill="#2D60FF" radius={[10, 10, 10, 10]} />
                  <Bar dataKey="credit" fill="#FFBB38" radius={[10, 10, 10, 10]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Invoices Sent */}
          <div className="w-[320px]">
            <h2 className="text-xl font-semibold text-[#343C6A] mb-4">Invoices Sent</h2>
            <div className="bg-white rounded-2xl p-6 shadow-sm flex flex-col gap-5">
              {invoices.map((inv) => (
                <div key={inv.id} className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full ${inv.bg} flex items-center justify-center flex-shrink-0 ${inv.iconColor}`}>
                    {inv.icon}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-[#343C6A]">{inv.name}</p>
                    <p className="text-xs text-[#718EBF]">{inv.time}</p>
                  </div>
                  <p className="text-sm font-bold text-[#343C6A]">{inv.amount}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Accounts;