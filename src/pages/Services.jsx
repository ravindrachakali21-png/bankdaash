import React from 'react';
import profile from '../assets/profile.png';
import { FiSearch, FiSettings } from 'react-icons/fi';
import { FaBell } from 'react-icons/fa';

const topCards = [
  {
    label: 'Life Insurance',
    desc: 'Unlimited protection',
    bg: 'bg-[#E7EDFF]',
    iconColor: 'text-[#2D60FF]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
        <path d="M12 2L3 7v5c0 5.25 3.75 10.15 9 11.35C17.25 22.15 21 17.25 21 12V7L12 2z" opacity="0.3"/>
        <path d="M12 2L3 7v5c0 5.25 3.75 10.15 9 11.35C17.25 22.15 21 17.25 21 12V7L12 2zm-1 13l-3-3 1.41-1.41L11 12.17l4.59-4.58L17 9l-6 6z" />
      </svg>
    ),
  },
  {
    label: 'Shopping',
    desc: 'Buy. Think. Grow.',
    bg: 'bg-[#FFF5D9]',
    iconColor: 'text-[#FFBB38]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
        <path d="M18 6h-2c0-2.21-1.79-4-4-4S8 3.79 8 6H6c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-6-2c1.1 0 2 .9 2 2h-4c0-1.1.9-2 2-2zm6 16H6V8h2v2c0 .55.45 1 1 1s1-.45 1-1V8h4v2c0 .55.45 1 1 1s1-.45 1-1V8h2v12z" />
      </svg>
    ),
  },
  {
    label: 'Safety',
    desc: 'We are your allies',
    bg: 'bg-[#DCFAF8]',
    iconColor: 'text-[#16DBCC]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
        <path d="M12 2L3 7v5c0 5.25 3.75 10.15 9 11.35C17.25 22.15 21 17.25 21 12V7L12 2z" opacity="0.3"/>
        <path d="M12 2L3 7v5c0 5.25 3.75 10.15 9 11.35C17.25 22.15 21 17.25 21 12V7L12 2zm0 18.9C7.58 19.75 4.05 15.6 4 11.1V8.25l8-3.56 8 3.56V12c-.05 4.6-3.58 8.75-8 9.9z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
];

const servicesList = [
  {
    id: 1,
    name: 'Business loans',
    desc: 'It is a long established',
    bg: 'bg-[#FFE0EB]',
    iconColor: 'text-[#FF82AC]',
    active: false,
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14.93V18h-2v-1.07C9.39 16.57 8 15.4 8 14h2c0 .55.9 1 2 1s2-.45 2-1c0-.62-.73-1-2.35-1.37C9.58 12.18 8 11.36 8 10c0-1.4 1.39-2.57 3-2.93V6h2v1.07C14.61 7.43 16 8.6 16 10h-2c0-.55-.9-1-2-1s-2 .45-2 1c0 .62.73 1 2.35 1.37 1.97.45 3.65 1.23 3.65 2.63 0 1.4-1.39 2.57-3 2.93z" />
      </svg>
    ),
  },
  {
    id: 2,
    name: 'Checking accounts',
    desc: 'It is a long established',
    bg: 'bg-[#FFF5D9]',
    iconColor: 'text-[#FFBB38]',
    active: false,
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
        <path d="M20 7H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2z" opacity="0.4"/>
        <path d="M16 7V5c0-1.1-.9-2-2-2h-4c-1.1 0-2 .9-2 2v2h8z" />
        <rect x="11" y="12" width="2" height="5" rx="1" />
      </svg>
    ),
  },
  {
    id: 3,
    name: 'Savings accounts',
    desc: 'It is a long established',
    bg: 'bg-[#FFE0EB]',
    iconColor: 'text-[#FF82AC]',
    active: true,
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
        <path d="M5 9l4 4 4-4 4 4" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M3 3v18h18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: 4,
    name: 'Debit and credit cards',
    desc: 'It is a long established',
    bg: 'bg-[#E7EDFF]',
    iconColor: 'text-[#2D60FF]',
    active: false,
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
      </svg>
    ),
  },
  {
    id: 5,
    name: 'Life Insurance',
    desc: 'It is a long established',
    bg: 'bg-[#DCFAF8]',
    iconColor: 'text-[#16DBCC]',
    active: false,
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
        <path d="M12 2L3 7v5c0 5.25 3.75 10.15 9 11.35C17.25 22.15 21 17.25 21 12V7L12 2zm-1 13l-3-3 1.41-1.41L11 12.17l4.59-4.58L17 9l-6 6z" />
      </svg>
    ),
  },
  {
    id: 6,
    name: 'Business loans',
    desc: 'It is a long established',
    bg: 'bg-[#FFE0EB]',
    iconColor: 'text-[#FF82AC]',
    active: false,
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14.93V18h-2v-1.07C9.39 16.57 8 15.4 8 14h2c0 .55.9 1 2 1s2-.45 2-1c0-.62-.73-1-2.35-1.37C9.58 12.18 8 11.36 8 10c0-1.4 1.39-2.57 3-2.93V6h2v1.07C14.61 7.43 16 8.6 16 10h-2c0-.55-.9-1-2-1s-2 .45-2 1c0 .62.73 1 2.35 1.37 1.97.45 3.65 1.23 3.65 2.63 0 1.4-1.39 2.57-3 2.93z" />
      </svg>
    ),
  },
];

const Services = () => {
  return (
    <div className="ml-[250px] min-h-screen bg-[#F5F7FA]">
      {/* Topbar */}
      <div className="flex items-center justify-between px-8 py-5 bg-white border-b border-gray-100">
        <h1 className="text-[28px] font-semibold text-[#343C6A]">Services</h1>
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

        {/* Top Cards */}
        <div className="grid grid-cols-3 gap-5">
          {topCards.map((card, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 flex items-center gap-5 shadow-sm">
              <div className={`w-16 h-16 rounded-full ${card.bg} flex items-center justify-center flex-shrink-0 ${card.iconColor}`}>
                {card.icon}
              </div>
              <div>
                <p className="text-lg font-bold text-[#343C6A]">{card.label}</p>
                <p className="text-sm text-[#718EBF]">{card.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bank Services List */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="px-6 pt-6 pb-2">
            <h2 className="text-xl font-semibold text-[#343C6A]">Bank Services List</h2>
          </div>

          <div className="flex flex-col">
            {servicesList.map((service, i) => (
              <div
                key={service.id}
                className={`flex items-center gap-6 px-6 py-5 ${
                  i !== servicesList.length - 1 ? 'border-b border-gray-100' : ''
                }`}
              >
                {/* Icon + Name */}
                <div className="flex items-center gap-4 w-[220px] flex-shrink-0">
                  <div className={`w-12 h-12 rounded-full ${service.bg} flex items-center justify-center flex-shrink-0 ${service.iconColor}`}>
                    {service.icon}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#343C6A]">{service.name}</p>
                    <p className="text-xs text-[#718EBF]">{service.desc}</p>
                  </div>
                </div>

                {/* Lorem Ipsum Col 1 */}
                <div className="flex-1">
                  <p className="text-sm font-medium text-[#343C6A]">Lorem Ipsum</p>
                  <p className="text-xs text-[#718EBF]">Many publishing</p>
                </div>

                {/* Lorem Ipsum Col 2 */}
                <div className="flex-1">
                  <p className="text-sm font-medium text-[#343C6A]">Lorem Ipsum</p>
                  <p className="text-xs text-[#718EBF]">Many publishing</p>
                </div>

                {/* Lorem Ipsum Col 3 */}
                <div className="flex-1">
                  <p className="text-sm font-medium text-[#343C6A]">Lorem Ipsum</p>
                  <p className="text-xs text-[#718EBF]">Many publishing</p>
                </div>

                {/* View Details Button */}
                <div className="flex-shrink-0">
                  <button
                    className={`px-5 py-2 rounded-full border text-sm font-medium transition ${
                      service.active
                        ? 'bg-[#2D60FF] border-[#2D60FF] text-white'
                        : 'border-[#718EBF] text-[#343C6A] hover:border-[#2D60FF] hover:text-[#2D60FF]'
                    }`}
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Services;