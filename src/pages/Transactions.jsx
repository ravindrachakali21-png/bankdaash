import React, { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell
} from 'recharts';
import chipWhite from '../assets/chip-white.png';
import chipBlack from '../assets/chip-black.png';
import profile from '../assets/profile.png';
import { FiSearch, FiSettings } from 'react-icons/fi';
import { FaBell } from 'react-icons/fa';

const expenseData = [
  { month: 'Aug', value: 220 },
  { month: 'Sep', value: 320 },
  { month: 'Oct', value: 180 },
  { month: 'Nov', value: 140 },
  { month: 'Dec', value: 480 },
  { month: 'Jan', value: 220 },
];

const allTransactions = [
  { id: 1, desc: 'Spotify Subscription', txId: '#12548796', type: 'Shopping',  card: '1234 ****', date: '28 Jan, 12.30 AM', amount: '-$2,500', isCredit: false },
  { id: 2, desc: 'Freepik Sales',         txId: '#12548796', type: 'Transfer',  card: '1234 ****', date: '25 Jan, 10.40 PM', amount: '+$750',   isCredit: true  },
  { id: 3, desc: 'Mobile Service',        txId: '#12548796', type: 'Service',   card: '1234 ****', date: '20 Jan, 10.40 PM', amount: '-$150',   isCredit: false },
  { id: 4, desc: 'Wilson',                txId: '#12548796', type: 'Transfer',  card: '1234 ****', date: '15 Jan, 03.29 PM', amount: '-$1050',  isCredit: false },
  { id: 5, desc: 'Emilly',                txId: '#12548796', type: 'Transfer',  card: '1234 ****', date: '14 Jan, 10.40 PM', amount: '+$840',   isCredit: true  },
];

const Transactions = () => {
  const [activeTab, setActiveTab] = useState('All Transactions');

  const tabs = ['All Transactions', 'Income', 'Expense'];

  const filteredTransactions = allTransactions.filter((t) => {
    if (activeTab === 'Income') return t.isCredit;
    if (activeTab === 'Expense') return !t.isCredit;
    return true;
  });

  return (
    <div className="ml-[250px] min-h-screen bg-[#F5F7FA]">
      {/* Topbar */}
      <div className="flex items-center justify-between px-8 py-5 bg-white border-b border-gray-100">
        <h1 className="text-[28px] font-semibold text-[#343C6A]">Transactions</h1>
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

        {/* Top Row - My Cards + My Expense */}
        <div className="flex gap-6">

          {/* My Cards */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-[#343C6A]">My Cards</h2>
              <span className="text-[#343C6A] font-medium cursor-pointer text-sm">+ Add Card</span>
            </div>
            <div className="flex gap-5">
              {/* Blue Card */}
              <div className="flex-1 bg-gradient-to-br from-[#2D60FF] to-[#6B8EFF] rounded-2xl p-6 text-white flex flex-col justify-between min-h-[190px]">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs opacity-70 mb-1">Balance</p>
                    <p className="text-2xl font-bold">$5,756</p>
                  </div>
                  <img src={chipWhite} alt="chip" className="w-10 h-8 object-contain" />
                </div>
                <div className="flex gap-10">
                  <div>
                    <p className="text-[10px] opacity-60 uppercase tracking-wider">Card Holder</p>
                    <p className="text-sm font-semibold mt-0.5">Eddy Cusuma</p>
                  </div>
                  <div>
                    <p className="text-[10px] opacity-60 uppercase tracking-wider">Valid Thru</p>
                    <p className="text-sm font-semibold mt-0.5">12/22</p>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-base font-medium tracking-widest">3778 **** **** 1234</p>
                  <div className="flex -space-x-3">
                    <div className="w-8 h-8 rounded-full bg-white opacity-60"></div>
                    <div className="w-8 h-8 rounded-full bg-white opacity-40"></div>
                  </div>
                </div>
              </div>

              {/* White Card */}
              <div className="flex-1 bg-white rounded-2xl p-6 border border-gray-100 flex flex-col justify-between min-h-[190px] shadow-sm">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Balance</p>
                    <p className="text-2xl font-bold text-[#343C6A]">$5,756</p>
                  </div>
                  <img src={chipBlack} alt="chip" className="w-10 h-8 object-contain opacity-40" />
                </div>
                <div className="flex gap-10">
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider">Card Holder</p>
                    <p className="text-sm font-semibold text-[#343C6A] mt-0.5">Eddy Cusuma</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider">Valid Thru</p>
                    <p className="text-sm font-semibold text-[#343C6A] mt-0.5">12/22</p>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-base font-medium tracking-widest text-[#343C6A]">3778 **** **** 1234</p>
                  <div className="flex -space-x-3">
                    <div className="w-8 h-8 rounded-full bg-gray-300 opacity-60"></div>
                    <div className="w-8 h-8 rounded-full bg-gray-400 opacity-40"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* My Expense */}
          <div className="w-[320px]">
            <h2 className="text-xl font-semibold text-[#343C6A] mb-4">My Expense</h2>
            <div className="bg-white rounded-2xl p-5 shadow-sm h-[190px] flex items-end">
              <ResponsiveContainer width="100%" height={150}>
                <BarChart data={expenseData} barCategoryGap="25%">
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#718EBF', fontSize: 12 }} />
                  <YAxis hide />
                  <Bar dataKey="value" radius={[6, 6, 6, 6]}>
                    {expenseData.map((entry, index) => (
                      <Cell
                        key={index}
                        fill={entry.month === 'Dec' ? '#16DBCC' : '#E2E8F4'}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Recent Transactions Table */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-[#343C6A] mb-5">Recent Transactions</h2>

          {/* Tabs */}
          <div className="flex gap-8 border-b border-gray-100 mb-6">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 text-sm font-medium transition-all duration-200 ${
                  activeTab === tab
                    ? 'text-[#2D60FF] border-b-2 border-[#2D60FF]'
                    : 'text-[#718EBF]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Table */}
          <table className="w-full">
            <thead>
              <tr>
                {['Description', 'Transaction ID', 'Type', 'Card', 'Date', 'Amount', 'Receipt'].map((h) => (
                  <th key={h} className="text-left text-sm font-medium text-[#718EBF] pb-4 pr-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((t, i) => (
                <tr key={t.id} className={i !== filteredTransactions.length - 1 ? 'border-b border-gray-50' : ''}>
                  <td className="py-4 pr-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${t.isCredit ? 'border-[#16DBCC]' : 'border-[#FF4B4B]'}`}>
                        {t.isCredit ? (
                          <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#16DBCC]" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M12 19V5M5 12l7-7 7 7" />
                          </svg>
                        ) : (
                          <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#FF4B4B]" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M12 5v14M19 12l-7 7-7-7" />
                          </svg>
                        )}
                      </div>
                      <span className="text-sm font-medium text-[#343C6A]">{t.desc}</span>
                    </div>
                  </td>
                  <td className="py-4 pr-4 text-sm text-[#718EBF]">{t.txId}</td>
                  <td className="py-4 pr-4 text-sm text-[#343C6A]">{t.type}</td>
                  <td className="py-4 pr-4 text-sm text-[#343C6A]">{t.card}</td>
                  <td className="py-4 pr-4 text-sm text-[#343C6A]">{t.date}</td>
                  <td className={`py-4 pr-4 text-sm font-bold ${t.isCredit ? 'text-[#16DBCC]' : 'text-[#FF4B4B]'}`}>{t.amount}</td>
                  <td className="py-4">
                    <button className="px-5 py-1.5 rounded-full border border-[#718EBF] text-sm text-[#343C6A] hover:bg-gray-50 transition">
                      Download
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100">
            <button className="flex items-center gap-1 text-sm text-[#343C6A] font-medium hover:text-[#2D60FF] transition">
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 18l-6-6 6-6" />
              </svg>
              Previous
            </button>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4].map((page) => (
                <button
                  key={page}
                  className={`w-9 h-9 rounded-full text-sm font-medium transition ${
                    page === 1
                      ? 'bg-[#2D60FF] text-white'
                      : 'text-[#343C6A] hover:bg-gray-100'
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>
            <button className="flex items-center gap-1 text-sm text-[#343C6A] font-medium hover:text-[#2D60FF] transition">
              Next
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Transactions;