import React from 'react';
import { Routes, Route } from 'react-router-dom';
import SideBar from './SideBar';
import InvestmentName from './InvestmentName';
import EnterInvestment from './EnterInvestment';
import InvestMoney from './InvestMoney';
import InvestmentDetail from './InvestmentDetail';
import SoldShare from './SoldShare';
import ProfitLoss from './ProfitLoss';
import WithDrawMoney from './WithDrawMoney';
import WithDrawform from './WithDrawform';
import Summery from './Summery';
import MainDashBoard from './MainDashBoard';
import WithDrawDetail from './WithDrawDetail';
import AddInvestment from './AddInvestment';
import UpdateProfile from './UpdateProfile';

export default function DashBoard() {
  return (
    <div className="flex min-h-screen w-full m-0 p-0" style={{ backgroundColor: '#033a45', color: 'white' }}>
      {/* Sidebar */}
      <div className="w-64" style={{ backgroundColor: '#033a45' }}>
        <SideBar />
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto m-0 p-0">
        <div className="min-h-screen p-6">
          <Routes>
            <Route path="/investment-name" element={<InvestmentName />} />
            <Route path="/enter-investment" element={<EnterInvestment />} />
            <Route path="/invest-Now" element={<InvestMoney />} />
            <Route path="/investment-detail" element={<InvestmentDetail />} />
            <Route path="/sold-share" element={<SoldShare />} />
            <Route path="/profit-loss" element={<ProfitLoss />} />
            <Route path='/withdraw-money' element={<WithDrawMoney/>}></Route>
            <Route path='/withdraw-form' element={<WithDrawform/>}></Route>
            <Route path='/summery' element={<Summery/>}></Route>
            <Route path='/withdraw-detail' element={<WithDrawDetail/>}></Route>
            <Route path='/add-investment' element={<AddInvestment/>}></Route>
            <Route path='/update-profile' element={<UpdateProfile/>}></Route>
            <Route
              path="/"
              element={<MainDashBoard/>}
            />
          </Routes>
        </div>
      </div>
    </div>
  );
}
