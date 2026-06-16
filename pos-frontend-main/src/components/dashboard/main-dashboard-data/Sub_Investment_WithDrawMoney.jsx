import React, { useEffect, useState, useRef } from 'react'; 
import axios from 'axios';
import {
  Doughnut,
  Bar,
  Line,
} from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
} from 'chart.js';
import * as THREE from 'three';

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement
);

export default function Sub_Investment_WithDrawMoney() {
  const [stats, setStats] = useState({
    totalSubInvestedMoney: 0,
    totalWithdrawn: 0,
    totalSoldShares: 0,
  });

  const mountRef = useRef(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get('https://pos-backend-production-5364.up.railway.app/api/investment');
        const investments = res.data;

        let totalSubInvestedMoney = 0;
        let totalWithdrawn = 0;
        let totalSoldShares = 0;

        investments.forEach(inv => {
          inv.persons.forEach(p => {
            totalWithdrawn += p.withdrawAmount || 0;
          });
          inv.subInvestments.forEach(sub => {
            totalSubInvestedMoney += sub.investedMoney || 0;
            totalSoldShares += sub.soldShareCount || 0;
          });
        });

        setStats({
          totalSubInvestedMoney,
          totalWithdrawn,
          totalSoldShares,
        });
      } catch (error) {
        console.error('❌ Failed to fetch data:', error);
      }
    };

    fetchData();
  }, []);

  // Chart data
  const doughnutData = {
    labels: ['Withdrawn', 'Remaining'],
    datasets: [
      {
        data: [stats.totalWithdrawn, stats.totalSubInvestedMoney - stats.totalWithdrawn],
        backgroundColor: ['#e63946', '#00ff99'],
        borderWidth: 1,
      },
    ],
  };

  const barData = {
    labels: ['Sold Shares'],
    datasets: [
      {
        label: 'Total Sold Shares',
        data: [stats.totalSoldShares],
        backgroundColor: '#ffb703',
      },
    ],
  };

  const lineData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
    datasets: [
      {
        label: 'Withdraw Trend (Sample)',
        data: [1200, 3000, 4000, 2500, stats.totalWithdrawn],
        fill: false,
        borderColor: '#00b4d8',
        tension: 0.4,
      },
    ],
  };

  return (
    <div className="bg-[#033a45] min-h-screen text-white px-5">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-16 justify-items-center">
        <div className="bg-[#022c36] p-8 rounded-2xl shadow-2xl w-full max-w-xl">
          <h4 className="text-xl font-semibold text-[#c0e640] mb-2">Total Sub-Invested Money</h4>
          <p className="text-3xl font-bold tracking-wide">
            $ {stats.totalSubInvestedMoney.toLocaleString()}
          </p>
        </div>

        <div className="bg-[#022c36] p-8 rounded-2xl shadow-2xl w-full max-w-xl">
          <h4 className="text-xl font-semibold text-[#c0e640] mb-2">Total Withdrawn Money</h4>
          <p className="text-3xl font-bold tracking-wide">
            $ {stats.totalWithdrawn.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10 justify-items-center">
        <div className="bg-[#022c36] p-6 rounded-2xl shadow-lg w-full max-w-md">
          <h4 className="text-xl font-semibold mb-4 text-[#c0e640]">Withdrawn Overview</h4>
          <Doughnut data={doughnutData} />
        </div>

        <div className="bg-[#022c36] p-6 rounded-2xl shadow-lg w-full max-w-md">
          <h4 className="text-xl font-semibold mb-4 text-[#c0e640]">Sold Shares Overview</h4>
          <Bar data={barData} />
        </div>

        <div className="bg-[#022c36] p-6 rounded-2xl shadow-lg w-full max-w-md">
          <h4 className="text-xl font-semibold mb-4 text-[#c0e640]">Withdraw Trend</h4>
          <Line data={lineData} />
        </div>
      </div>
    </div>
  );
}
