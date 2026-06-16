import React from 'react';
import { NavLink } from 'react-router-dom';
import { AiFillHome } from 'react-icons/ai';
import { FaUserPlus, FaHandHoldingUsd, FaChartBar, FaMoneyCheckAlt } from 'react-icons/fa';
import { GiProfit } from 'react-icons/gi';
import { FiLogOut } from 'react-icons/fi';

export default function SideBar() {
  const baseLink = 'flex items-center gap-3 py-3 px-4 rounded-lg text-base transition-all duration-200';
  const activeLink = 'bg-[#c0e640] text-[#021f25] font-semibold shadow-md';

  return (
    <div className="w-full sm:w-64 min-h-screen bg-[#074551] text-white shadow-lg">
      {/* <h2 className="text-2xl font-bold mb-6 text-[#c0e640] tracking-wide text-center mt-6">
        BroshTech POS
      </h2> */}

      <nav className="space-y-2 mt-10">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            isActive ? `${baseLink} ${activeLink}` : `${baseLink} hover:bg-[#03292f] hover:text-[#c0e640]`
          }
        >
          <AiFillHome className="text-[18px]" /> Home
        </NavLink>

        <NavLink
          to="/dashboard/investment-name"
          className={({ isActive }) =>
            isActive ? `${baseLink} ${activeLink}` : `${baseLink} hover:bg-[#03292f] hover:text-[#c0e640]`
          }
        >
          <FaUserPlus className="text-[18px]" /> Enter Investor
        </NavLink>

        <NavLink
          to="/dashboard/enter-investment"
          className={({ isActive }) =>
            isActive ? `${baseLink} ${activeLink}` : `${baseLink} hover:bg-[#03292f] hover:text-[#c0e640]`
          }
        >
          <FaHandHoldingUsd className="text-[18px]" /> Invest Now
        </NavLink>

        <NavLink
          to="/dashboard/investment-detail"
          className={({ isActive }) =>
            isActive ? `${baseLink} ${activeLink}` : `${baseLink} hover:bg-[#03292f] hover:text-[#c0e640]`
          }
        >
          <FaChartBar className="text-[18px]" /> Investment Detail
        </NavLink>

        <NavLink
          to="/dashboard/profit-loss"
          className={({ isActive }) =>
            isActive ? `${baseLink} ${activeLink}` : `${baseLink} hover:bg-[#03292f] hover:text-[#c0e640]`
          }
        >
          <GiProfit className="text-[18px]" /> Profit Loss
        </NavLink>

        <NavLink
          to="/dashboard/withdraw-money"
          className={({ isActive }) =>
            isActive ? `${baseLink} ${activeLink}` : `${baseLink} hover:bg-[#03292f] hover:text-[#c0e640]`
          }
        >
          <FaMoneyCheckAlt className="text-[18px]" /> Withdraw Money
        </NavLink>

<NavLink
          to="/dashboard/summery"
          className={({ isActive }) =>
            isActive ? `${baseLink} ${activeLink}` : `${baseLink} hover:bg-[#03292f] hover:text-[#c0e640]`
          }
        >
          <FiLogOut className="text-[18px]" /> Account Detail
        </NavLink>

        <NavLink
          to="/dashboard/withdraw-detail"
          className={({ isActive }) =>
            isActive ? `${baseLink} ${activeLink}` : `${baseLink} hover:bg-[#03292f] hover:text-[#c0e640]`
          }
        >
          <FiLogOut className="text-[18px]" /> WithDraw Detail
        </NavLink>
        
        <NavLink
          to="/dashboard/update-profile"
          className={({ isActive }) =>
            isActive ? `${baseLink} ${activeLink}` : `${baseLink} hover:bg-[#03292f] hover:text-[#c0e640]`
          }
        >
          <FiLogOut className="text-[18px]" /> Profile
        </NavLink>

        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? `${baseLink} ${activeLink}` : `${baseLink} hover:bg-[#03292f] hover:text-[#c0e640]`
          }
        >
          <FiLogOut className="text-[18px]" /> LogOut
        </NavLink>
      </nav>
    </div>
  );
}
