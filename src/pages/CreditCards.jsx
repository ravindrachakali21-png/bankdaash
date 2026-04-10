import React, { useState } from 'react';
import chipWhite from '../assets/chip-white.png';
import chipBlack from '../assets/chip-black.png';
import profile from '../assets/profile.png';
import { FiSearch, FiSettings, FiChevronDown } from 'react-icons/fi';
import { FaBell } from 'react-icons/fa';

// Donut Chart SVG
const DonutChart = () => {
  const segments = [
    { percent: 35, color: '#2D60FF' },
    { percent: 20, color: '#16DBCC' },
    { percent: 25, color: '#FF82AC' },
    { percent: 20, color: '#FFBB38' },
  ];
  const cx = 100, cy = 100, r = 80, inner = 45;
  let currentAngle = -90;

  const getCoords = (angle, radius) => ({
    x: cx + radius * Math.cos((angle * Math.PI) / 180),
    y: cy + radius * Math.sin((angle * Math.PI) / 180),
  });

  const paths = segments.map((seg) => {
    const startAngle = currentAngle;
    const endAngle = currentAngle + seg.percent * 3.6;
    const s = getCoords(startAngle, r);
    const e = getCoords(endAngle, r);
    const si = getCoords(startAngle, inner);
    const ei = getCoords(endAngle, inner);
    const largeArc = seg.percent > 50 ? 1 : 0;
    const path = `M ${si.x} ${si.y} L ${s.x} ${s.y} A ${r} ${r} 0 ${largeArc} 1 ${e.x} ${e.y} L ${ei.x} ${ei.y} A ${inner} ${inner} 0 ${largeArc} 0 ${si.x} ${si.y} Z`;
    currentAngle = endAngle;
    return { ...seg, path };
  });

  return (
    <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
      {paths.map((seg, i) => (
        <path key={i} d={seg.path} fill={seg.color} />
      ))}
    </svg>
  );
};

const cardList = [
  {
    id: 1,
    bg: 'bg-[#E7EDFF]',
    iconColor: 'text-[#2D60FF]',
    bank: 'DBL Bank',
    cardNumber: '**** **** 5600',
    namain: 'William',
  },
  {
    id: 2,
    bg: 'bg-[#FFE0EB]',
    iconColor: 'text-[#FF82AC]',
    bank: 'BRC Bank',
    cardNumber: '**** **** 4300',
    namain: 'Michel',
  },
  {
    id: 3,
    bg: 'bg-[#FFF5D9]',
    iconColor: 'text-[#FFBB38]',
    bank: 'ABM Bank',
    cardNumber: '**** **** 7560',
    namain: 'Edward',
  },
];

const cardSettings = [
  {
    label: 'Block Card',
    desc: 'Instantly block your card',
    bg: 'bg-[#FFF5D9]',
    iconColor: 'text-[#FFBB38]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
        <path d="M20 4H4c-1.11 0-2 .89-2 2v12c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z" />
        <path d="M6 14h4v2H6z" />
      </svg>
    ),
  },
  {
    label: 'Change Pin Code',
    desc: 'Choose another pin code',
    bg: 'bg-[#E7EDFF]',
    iconColor: 'text-[#2D60FF]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
        <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
      </svg>
    ),
  },
  {
    label: 'Add to Google Pay',
    desc: 'Withdraw without any card',
    bg: 'bg-[#FFE0EB]',
    iconColor: 'text-[#FF82AC]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z" opacity="0.3"/>
        <text x="6.5" y="15.5" fontSize="10" fontWeight="bold" fill="currentColor">G</text>
      </svg>
    ),
  },
  {
    label: 'Add to Apple Pay',
    desc: 'Withdraw without any card',
    bg: 'bg-[#DCFAF8]',
    iconColor: 'text-[#16DBCC]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
      </svg>
    ),
  },
  {
    label: 'Add to Apple Store',
    desc: 'Withdraw without any card',
    bg: 'bg-[#DCFAF8]',
    iconColor: 'text-[#16DBCC]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
      </svg>
    ),
  },
];

const CardIcon = ({ iconColor, bg }) => (
  <div className={`w-12 h-12 rounded-full ${bg} flex items-center justify-center flex-shrink-0 ${iconColor}`}>
    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
      <path d="M20 4H4c-1.11 0-2 .89-2 2v12c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z" />
    </svg>
  </div>
);

const CreditCards = () => {
  const [cardType, setCardType] = useState('Classic');
  const [nameOnCard, setNameOnCard] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expirationDate, setExpirationDate] = useState('25 January 2025');

  return (
    <div className="ml-[250px] min-h-[1319px] bg-[#F5F7FA] w-full">
      {/* Topbar */}
      <div className="flex items-center justify-between px-8 py-5 bg-white border-b border-gray-100">
        <h1 className="text-[28px] font-semibold text-[#343C6A]">Credit Cards</h1>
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

        {/* My Cards Row */}
        <div>
          <h2 className="text-xl font-semibold text-[#343C6A] mb-4">My Cards</h2>
          <div className="flex gap-5">
            {/* Blue Card 1 */}
            <div className="w-[340px] bg-gradient-to-br from-[#2D60FF] to-[#6B8EFF] rounded-2xl p-6 text-white flex flex-col justify-between min-h-[190px] flex-shrink-0">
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

            {/* Blue Card 2 - darker */}
            <div className="w-[340px] bg-gradient-to-br from-[#2D60FF] via-[#4B73FF] to-[#3A1FCC] rounded-2xl p-6 text-white flex flex-col justify-between min-h-[190px] flex-shrink-0">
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

        {/* Middle Row - Card Expense Statistics + Card List */}
        <div className="flex gap-6">

          {/* Card Expense Statistics */}
          <div className="w-[380px] flex-shrink-0">
            <h2 className="text-xl font-semibold text-[#343C6A] mb-4">Card Expense Statistics</h2>
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <DonutChart />
              <div className="grid grid-cols-2 gap-3 mt-4">
                {[
                  { color: 'bg-[#2D60FF]', label: 'DBL Bank' },
                  { color: 'bg-[#FF82AC]', label: 'BRC Bank' },
                  { color: 'bg-[#16DBCC]', label: 'ABM Bank' },
                  { color: 'bg-[#FFBB38]', label: 'MCP Bank' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className={`w-3 h-3 rounded-full ${item.color} flex-shrink-0`}></span>
                    <span className="text-sm text-[#718EBF]">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Card List */}
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-[#343C6A] mb-4">Card List</h2>
            <div className="bg-white rounded-2xl p-2 shadow-sm">
              {cardList.map((card, i) => (
                <div
                  key={card.id}
                  className={`flex items-center gap-5 px-5 py-5 ${i !== cardList.length - 1 ? 'border-b border-gray-100' : ''}`}
                >
                  <CardIcon bg={card.bg} iconColor={card.iconColor} />
                  <div className="w-28">
                    <p className="text-sm font-semibold text-[#343C6A]">Card Type</p>
                    <p className="text-xs text-[#718EBF]">Secondary</p>
                  </div>
                  <div className="w-24">
                    <p className="text-sm font-semibold text-[#343C6A]">Bank</p>
                    <p className="text-xs text-[#718EBF]">{card.bank}</p>
                  </div>
                  <div className="w-36">
                    <p className="text-sm font-semibold text-[#343C6A]">Card Number</p>
                    <p className="text-xs text-[#718EBF]">{card.cardNumber}</p>
                  </div>
                  <div className="w-28">
                    <p className="text-sm font-semibold text-[#343C6A]">Namain Card</p>
                    <p className="text-xs text-[#718EBF]">{card.namain}</p>
                  </div>
                  <button className="ml-auto text-[#2D60FF] text-sm font-medium hover:underline whitespace-nowrap">
                    View Details
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row - Add New Card + Card Setting */}
        <div className="flex gap-6">

          {/* Add New Card */}
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-[#343C6A] mb-4">Add New Card</h2>
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <p className="text-sm text-[#2D60FF] leading-relaxed mb-6">
                Credit Card generally means a plastic card issued by Scheduled Commercial Banks
                assigned to a Cardholder, with a credit limit, that can be used to purchase goods
                and services on credit or obtain cash advances.
              </p>
              <div className="grid grid-cols-2 gap-5 mb-5">
                <div>
                  <label className="text-sm text-[#343C6A] mb-2 block">Card Type</label>
                  <input
                    type="text"
                    value={cardType}
                    onChange={(e) => setCardType(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#343C6A] outline-none focus:border-[#2D60FF] transition"
                  />
                </div>
                <div>
                  <label className="text-sm text-[#343C6A] mb-2 block">Name On Card</label>
                  <input
                    type="text"
                    value={nameOnCard}
                    onChange={(e) => setNameOnCard(e.target.value)}
                    placeholder="My Cards"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#343C6A] placeholder-gray-300 outline-none focus:border-[#2D60FF] transition"
                  />
                </div>
                <div>
                  <label className="text-sm text-[#343C6A] mb-2 block">Card Number</label>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    placeholder="**** **** **** ****"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#343C6A] placeholder-gray-300 outline-none focus:border-[#2D60FF] transition"
                  />
                </div>
                <div>
                  <label className="text-sm text-[#343C6A] mb-2 block">Expiration Date</label>
                  <div className="relative">
                    <select
                      value={expirationDate}
                      onChange={(e) => setExpirationDate(e.target.value)}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#343C6A] outline-none focus:border-[#2D60FF] appearance-none bg-white transition cursor-pointer"
                    >
                      <option>25 January 2025</option>
                      <option>25 February 2025</option>
                      <option>25 March 2025</option>
                    </select>
                    <FiChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  </div>
                </div>
              </div>
              <button className="bg-[#2D60FF] text-white px-8 py-3 rounded-xl text-sm font-semibold hover:bg-[#1a4fd8] transition">
                Add Card
              </button>
            </div>
          </div>

          {/* Card Setting */}
          <div className="w-[380px] flex-shrink-0">
            <h2 className="text-xl font-semibold text-[#343C6A] mb-4">Card Setting</h2>
            <div className="bg-white rounded-2xl p-4 shadow-sm flex flex-col gap-2">
              {cardSettings.map((s, i) => (
                <div key={i} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 cursor-pointer transition">
                  <div className={`w-12 h-12 rounded-full ${s.bg} flex items-center justify-center flex-shrink-0 ${s.iconColor}`}>
                    {s.icon}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#343C6A]">{s.label}</p>
                    <p className="text-xs text-[#718EBF]">{s.desc}</p>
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

export default CreditCards;