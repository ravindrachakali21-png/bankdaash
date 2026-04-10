import React from 'react';
import profile from '../assets/profile.png';
import { FiSearch, FiSettings } from 'react-icons/fi';
import { FaBell } from 'react-icons/fa';

const statsCards = [
  {
    label: 'Personal Loans',
    value: '$50,000',
    bg: 'bg-[#E7EDFF]',
    iconColor: 'text-[#2D60FF]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
      </svg>
    ),
  },
  {
    label: 'Corporate Loans',
    value: '$100,000',
    bg: 'bg-[#FFF5D9]',
    iconColor: 'text-[#FFBB38]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
        <path d="M20 7H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2z" opacity="0.4"/>
        <path d="M16 7V5c0-1.1-.9-2-2-2h-4c-1.1 0-2 .9-2 2v2h8z" />
        <rect x="11" y="12" width="2" height="5" rx="1" />
      </svg>
    ),
  },
  {
    label: 'Business Loans',
    value: '$500,000',
    bg: 'bg-[#FFE0EB]',
    iconColor: 'text-[#FF82AC]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
        <path d="M5 9l4 4 4-4 4 4" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M3 3v18h18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    label: 'Custom Loans',
    value: 'Choose Money',
    bg: 'bg-[#DCFAF8]',
    iconColor: 'text-[#16DBCC]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
        <path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z" />
      </svg>
    ),
  },
];

const loansData = [
  { sl: '01.', loanMoney: '$100,000', leftToRepay: '$40,500',  duration: '8 Months',  interestRate: '12%', installment: '$2,000 / month' },
  { sl: '02.', loanMoney: '$500,000', leftToRepay: '$250,000', duration: '36 Months', interestRate: '10%', installment: '$8,000 / month' },
  { sl: '03.', loanMoney: '$900,000', leftToRepay: '$40,500',  duration: '12 Months', interestRate: '12%', installment: '$5,000 / month' },
  { sl: '04.', loanMoney: '$50,000',  leftToRepay: '$40,500',  duration: '25 Months', interestRate: '5%',  installment: '$2,000 / month' },
  { sl: '05.', loanMoney: '$50,000',  leftToRepay: '$40,500',  duration: '5 Months',  interestRate: '16%', installment: '$10,000 / month' },
  { sl: '06.', loanMoney: '$80,000',  leftToRepay: '$25,500',  duration: '14 Months', interestRate: '8%',  installment: '$2,000 / month' },
  { sl: '07.', loanMoney: '$12,000',  leftToRepay: '$5,500',   duration: '9 Months',  interestRate: '13%', installment: '$500 / month' },
  { sl: '08.', loanMoney: '$160,000', leftToRepay: '$100,800', duration: '3 Months',  interestRate: '12%', installment: '$900 / month' },
];

const headers = ['SL No', 'Loan Money', 'Left to repay', 'Duration', 'Interest rate', 'Installment', 'Repay'];

const Loans = () => {
  return (
    <div className="ml-[250px] min-h-screen bg-[#F5F7FA]">
      {/* Topbar */}
      <div className="flex items-center justify-between px-8 py-5 bg-white border-b border-gray-100">
        <h1 className="text-[28px] font-semibold text-[#343C6A]">Loans</h1>
        <div className="flex items-center gap-5">
          <div className="flex items-center bg-[#F5F7FA] rounded-full px-4 py-2 gap-2 w-64">
            <FiSearch className="text-gray-400 text-lg" />
            <input
              type="text"
              placeholder="Search for something"
              className="bg-transparent outline-none text-sm text-gray-400 w-full"
            />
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
                <p className="text-xl font-bold text-[#343C6A]">{s.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Active Loans Overview Table */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="px-6 pt-6 pb-2">
            <h2 className="text-xl font-semibold text-[#343C6A]">Active Loans Overview</h2>
          </div>

          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                {headers.map((h) => (
                  <th
                    key={h}
                    className="text-left text-sm font-medium text-[#718EBF] px-6 py-4"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loansData.map((row, i) => (
                <tr
                  key={i}
                  className={i !== loansData.length - 1 ? 'border-b border-gray-50' : ''}
                >
                  <td className="px-6 py-5 text-sm text-[#718EBF]">{row.sl}</td>
                  <td className="px-6 py-5 text-sm text-[#343C6A]">{row.loanMoney}</td>
                  <td className="px-6 py-5 text-sm text-[#343C6A]">{row.leftToRepay}</td>
                  <td className="px-6 py-5 text-sm text-[#343C6A]">{row.duration}</td>
                  <td className="px-6 py-5 text-sm text-[#343C6A]">{row.interestRate}</td>
                  <td className="px-6 py-5 text-sm text-[#343C6A]">{row.installment}</td>
                  <td className="px-6 py-5">
                    <button className="px-6 py-2 rounded-full border border-[#2D60FF] text-sm font-semibold text-[#2D60FF] hover:bg-[#2D60FF] hover:text-white transition">
                      Repay
                    </button>
                  </td>
                </tr>
              ))}

              {/* Total Row */}
              <tr className="border-t border-gray-100">
                <td className="px-6 py-5 text-sm font-bold text-[#FF4B4B]">Total</td>
                <td className="px-6 py-5 text-sm font-bold text-[#FF4B4B]">$125,0000</td>
                <td className="px-6 py-5 text-sm font-bold text-[#FF4B4B]">$750,000</td>
                <td className="px-6 py-5"></td>
                <td className="px-6 py-5"></td>
                <td className="px-6 py-5 text-sm font-bold text-[#FF4B4B]">$50,000 / month</td>
                <td className="px-6 py-5"></td>
              </tr>
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};

export default Loans;