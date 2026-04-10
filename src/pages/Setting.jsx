import React, { useState } from 'react';
import profile from '../assets/profile.png';
import { FiSearch, FiSettings, FiChevronDown } from 'react-icons/fi';
import { FaBell } from 'react-icons/fa';
import { MdEdit } from 'react-icons/md';

const ToggleRow = ({ label, defaultEnabled }) => {
  const [enabled, setEnabled] = React.useState(defaultEnabled);
  return (
    <div className="flex items-center gap-4">
      <button
        onClick={() => setEnabled(!enabled)}
        className={`relative w-12 h-6 rounded-full transition-colors duration-300 flex-shrink-0 ${
          enabled ? 'bg-[#16DBCC]' : 'bg-gray-200'
        }`}
      >
        <span
          className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-300 ${
            enabled ? 'translate-x-6' : 'translate-x-0.5'
          }`}
        />
      </button>
      <span className="text-sm text-[#343C6A]">{label}</span>
    </div>
  );
};

const Setting = () => {
  const [activeTab, setActiveTab] = useState('Edit Profile');

  const [form, setForm] = useState({
    yourName: 'Charlene Reed',
    userName: 'Charlene Reed',
    email: 'charlenereed@gmail.com',
    password: '**********',
    dateOfBirth: '25 January 1990',
    presentAddress: 'San Jose, California, USA',
    permanentAddress: 'San Jose, California, USA',
    city: 'San Jose',
    postalCode: '45962',
    country: 'USA',
  });

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const tabs = ['Edit Profile', 'Preferences', 'Security'];

  return (
    <div className="ml-[250px] min-h-screen bg-[#F5F7FA]">
      {/* Topbar */}
      <div className="flex items-center justify-between px-8 py-5 bg-white border-b border-gray-100">
        <h1 className="text-[28px] font-semibold text-[#343C6A]">Setting</h1>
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
          <img
            src={profile}
            alt="Profile"
            className="w-11 h-11 rounded-full object-cover cursor-pointer"
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="px-8 py-6">
        <div className="bg-white rounded-2xl shadow-sm p-8">

          {/* Tabs */}
          <div className="flex gap-8 border-b border-gray-100 mb-8">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 text-base font-medium transition-all duration-200 ${
                  activeTab === tab
                    ? 'text-[#2D60FF] border-b-2 border-[#2D60FF]'
                    : 'text-[#718EBF] hover:text-[#2D60FF]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Edit Profile Content */}
          {activeTab === 'Edit Profile' && (
            <div className="flex gap-10">

              {/* Profile Photo */}
              <div className="flex-shrink-0">
                <div className="relative w-24 h-24">
                  <img
                    src={profile}
                    alt="Profile"
                    className="w-24 h-24 rounded-full object-cover"
                  />
                  <button className="absolute bottom-0 right-0 w-8 h-8 bg-[#2D60FF] rounded-full flex items-center justify-center shadow-md">
                    <MdEdit className="text-white text-sm" />
                  </button>
                </div>
              </div>

              {/* Form */}
              <div className="flex-1">
                <div className="grid grid-cols-2 gap-6">

                  {/* Your Name */}
                  <div>
                    <label className="text-sm font-medium text-[#343C6A] mb-2 block">
                      Your Name
                    </label>
                    <input
                      type="text"
                      value={form.yourName}
                      onChange={(e) => handleChange('yourName', e.target.value)}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#718EBF] outline-none focus:border-[#2D60FF] transition"
                    />
                  </div>

                  {/* User Name */}
                  <div>
                    <label className="text-sm font-medium text-[#343C6A] mb-2 block">
                      User Name
                    </label>
                    <input
                      type="text"
                      value={form.userName}
                      onChange={(e) => handleChange('userName', e.target.value)}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#718EBF] outline-none focus:border-[#2D60FF] transition"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="text-sm font-medium text-[#343C6A] mb-2 block">
                      Email
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#718EBF] outline-none focus:border-[#2D60FF] transition"
                    />
                  </div>

                  {/* Password */}
                  <div>
                    <label className="text-sm font-medium text-[#343C6A] mb-2 block">
                      Password
                    </label>
                    <input
                      type="password"
                      value={form.password}
                      onChange={(e) => handleChange('password', e.target.value)}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#718EBF] outline-none focus:border-[#2D60FF] transition"
                    />
                  </div>

                  {/* Date of Birth */}
                  <div>
                    <label className="text-sm font-medium text-[#343C6A] mb-2 block">
                      Date of Birth
                    </label>
                    <div className="relative">
                      <select
                        value={form.dateOfBirth}
                        onChange={(e) => handleChange('dateOfBirth', e.target.value)}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#718EBF] outline-none focus:border-[#2D60FF] appearance-none bg-white transition cursor-pointer"
                      >
                        <option>25 January 1990</option>
                        <option>15 March 1992</option>
                        <option>10 June 1988</option>
                      </select>
                      <FiChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                  </div>

                  {/* Present Address */}
                  <div>
                    <label className="text-sm font-medium text-[#343C6A] mb-2 block">
                      Present Address
                    </label>
                    <input
                      type="text"
                      value={form.presentAddress}
                      onChange={(e) => handleChange('presentAddress', e.target.value)}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#718EBF] outline-none focus:border-[#2D60FF] transition"
                    />
                  </div>

                  {/* Permanent Address */}
                  <div>
                    <label className="text-sm font-medium text-[#343C6A] mb-2 block">
                      Permanent Address
                    </label>
                    <input
                      type="text"
                      value={form.permanentAddress}
                      onChange={(e) => handleChange('permanentAddress', e.target.value)}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#718EBF] outline-none focus:border-[#2D60FF] transition"
                    />
                  </div>

                  {/* City */}
                  <div>
                    <label className="text-sm font-medium text-[#343C6A] mb-2 block">
                      City
                    </label>
                    <input
                      type="text"
                      value={form.city}
                      onChange={(e) => handleChange('city', e.target.value)}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#718EBF] outline-none focus:border-[#2D60FF] transition"
                    />
                  </div>

                  {/* Postal Code */}
                  <div>
                    <label className="text-sm font-medium text-[#343C6A] mb-2 block">
                      Postal Code
                    </label>
                    <input
                      type="text"
                      value={form.postalCode}
                      onChange={(e) => handleChange('postalCode', e.target.value)}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#718EBF] outline-none focus:border-[#2D60FF] transition"
                    />
                  </div>

                  {/* Country */}
                  <div>
                    <label className="text-sm font-medium text-[#343C6A] mb-2 block">
                      Country
                    </label>
                    <input
                      type="text"
                      value={form.country}
                      onChange={(e) => handleChange('country', e.target.value)}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#718EBF] outline-none focus:border-[#2D60FF] transition"
                    />
                  </div>

                </div>

                {/* Save Button */}
                <div className="flex justify-end mt-8">
                  <button className="bg-[#2D60FF] text-white px-16 py-3.5 rounded-xl text-base font-semibold hover:bg-[#1a4fd8] transition">
                    Save
                  </button>
                </div>

              </div>
            </div>
          )}

          {/* Preferences */}
          {activeTab === 'Preferences' && (
            <div className="flex flex-col gap-8">

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="text-sm font-medium text-[#343C6A] mb-2 block">Currency</label>
                  <input
                    type="text"
                    defaultValue="USD"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#718EBF] outline-none focus:border-[#2D60FF] transition"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-[#343C6A] mb-2 block">Time Zone</label>
                  <input
                    type="text"
                    defaultValue="(GMT-12:00) International Date Line West"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#718EBF] outline-none focus:border-[#2D60FF] transition"
                  />
                </div>
              </div>

              <div>
                <p className="text-base font-semibold text-[#343C6A] mb-5">Notification</p>
                <div className="flex flex-col gap-5">
                  <ToggleRow label="I send or receive digita currency" defaultEnabled={true} />
                  <ToggleRow label="I receive merchant order" defaultEnabled={false} />
                  <ToggleRow label="There are recommendation for my account" defaultEnabled={true} />
                </div>
              </div>

              <div className="flex justify-end mt-4">
                <button className="bg-[#2D60FF] text-white px-16 py-3.5 rounded-xl text-base font-semibold hover:bg-[#1a4fd8] transition">
                  Save
                </button>
              </div>

            </div>
          )}

          {/* Security */}
          {activeTab === 'Security' && (
            <div className="flex flex-col gap-8">

              <div>
                <p className="text-base font-semibold text-[#343C6A] mb-4">
                  Two-factor Authentication
                </p>
                <ToggleRow
                  label="Enable or disable two factor authentication"
                  defaultEnabled={true}
                />
              </div>

              <div className="flex flex-col gap-5">
                <p className="text-base font-semibold text-[#343C6A]">Change Password</p>
                <div className="w-1/2">
                  <label className="text-sm font-medium text-[#343C6A] mb-2 block">
                    Current Password
                  </label>
                  <input
                    type="password"
                    defaultValue="**********"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#718EBF] outline-none focus:border-[#2D60FF] transition"
                  />
                </div>
                <div className="w-1/2">
                  <label className="text-sm font-medium text-[#343C6A] mb-2 block">
                    New Password
                  </label>
                  <input
                    type="password"
                    defaultValue="**********"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#718EBF] outline-none focus:border-[#2D60FF] transition"
                  />
                </div>
              </div>

              <div className="flex justify-end mt-4">
                <button className="bg-[#2D60FF] text-white px-16 py-3.5 rounded-xl text-base font-semibold hover:bg-[#1a4fd8] transition">
                  Save
                </button>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Setting;