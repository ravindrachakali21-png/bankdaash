import React from 'react';
import { NavLink } from 'react-router-dom';
import logo from '../assets/logo.png';
import {
  FaHome, FaExchangeAlt, FaUser, FaChartBar,
  FaCreditCard, FaMoneyBillWave, FaCog, FaTools, FaStar
} from 'react-icons/fa';

const navItems = [
  { icon: <FaHome />, label: 'Dashboard', path: '/' },
  { icon: <FaExchangeAlt />, label: 'Transactions', path: '/transactions' },
  { icon: <FaUser />, label: 'Accounts', path: '/accounts' },
  { icon: <FaChartBar />, label: 'Investments', path: '/investments' },
  { icon: <FaCreditCard />, label: 'Credit Cards', path: '/credit-cards' },
  { icon: <FaMoneyBillWave />, label: 'Loans', path: '/loans' },
  { icon: <FaTools />, label: 'Services', path: '/services' },
  { icon: <FaStar />, label: 'My Privileges', path: '/privileges' },
  { icon: <FaCog />, label: 'Setting', path: '/setting' },
];

const Sidebar = () => {
  return (
    <div className="fixed left-0 top-0 h-full w-[250px] bg-white border-r border-gray-100 flex flex-col z-50">
      {/* Logo */}
      <div className="flex items-center gap-3 px-8 py-6 mb-4">
        <img src={logo} alt="BankDash Logo" className="w-8 h-8" />
        <span className="text-[#343C6A] font-extrabold text-2xl tracking-tight">BankDash.</span>
      </div>

      {/* Nav Items */}
      <nav className="flex flex-col gap-1 px-4">
        {navItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              `flex items-center gap-4 px-6 py-3.5 rounded-xl text-[15px] font-medium transition-all duration-200 group
              ${isActive
                ? 'text-[#2D60FF] bg-transparent border-l-4 border-[#2D60FF] rounded-none'
                : 'text-[#B1B1B1] hover:text-[#2D60FF]'
              }`
            }
          >
            <span className="text-[18px]">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;