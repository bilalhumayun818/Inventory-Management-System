import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { Bar } from 'react-chartjs-2';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function Cards() {
  const [stats, setStats] = useState({
    totalOriginalInvestment: 0,
    totalAmount: 0, // 👈 this replaces totalCurrentInvestment
    totalShares: 0,
    totalSubInvestments: 0,
    totalSoldShares: 0,
    totalWithdrawn: 0,
  });

  const canvasRef = useRef();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get('https://pos-backend-production-5364.up.railway.app/api/investment');
        const investments = res.data;

        let totalOriginalInvestment = 0;
        let totalWithdrawn = 0;
        let totalAmount = 0;
        let totalShares = 0;
        let totalSubInvestments = 0;
        let totalSoldShares = 0;

        investments.forEach((inv) => {
          inv.persons.forEach((p) => {
            totalOriginalInvestment += p.amount || 0;
            totalAmount += p.amount || 0;
            totalWithdrawn += p.withdrawAmount || 0;
          });

          totalSubInvestments += inv.subInvestments.length;

          inv.subInvestments.forEach((sub) => {
            totalShares += sub.shareCount || 0;
            totalSoldShares += sub.soldShareCount || 0;
          });
        });

        setStats({
          totalOriginalInvestment,
          totalAmount, // 👈 set updated total amount (not reduced)
          totalShares,
          totalSubInvestments,
          totalSoldShares,
          totalWithdrawn,
        });
      } catch (err) {
        console.error('Failed to load stats:', err);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer();
    renderer.setSize(300, 300);
    canvasRef.current.appendChild(renderer.domElement);

    const geometry = new THREE.TorusKnotGeometry(10, 3, 100, 16);
    const material = new THREE.MeshBasicMaterial({ color: 0xc0e640, wireframe: true });
    const knot = new THREE.Mesh(geometry, material);
    scene.add(knot);

    camera.position.z = 50;

    const controls = new OrbitControls(camera, renderer.domElement);

    const animate = function () {
      requestAnimationFrame(animate);
      knot.rotation.x += 0.01;
      knot.rotation.y += 0.01;
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      renderer.dispose();
      controls.dispose();
    };
  }, []);

  const chartData = {
    labels: ['Total Amount', 'Shares', 'Sub-Investments', 'Sold Shares', 'Withdrawn'],
    datasets: [
      {
        label: 'Investment Summary',
        data: [
          stats.totalAmount, // 👈 chart now uses totalAmount
          stats.totalShares,
          stats.totalSubInvestments,
          stats.totalSoldShares,
          stats.totalWithdrawn,
        ],
        backgroundColor: ['#00ff99', '#3ab4f2', '#ff9f1c', '#ff006e', '#8338ec'],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#033a45] px-6 text-white">
      <h2 className="text-3xl font-bold text-center mb-12 text-[#c0e640]">
        📍Investment Metrics Monitor
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-items-center mb-12">
        <div className="bg-[#022c36] p-6 rounded-xl shadow-md w-full max-w-sm text-center">
          <h4 className="text-[#c0e640] font-bold mb-2">💰 Total Amount</h4>
          <p className="text-3xl font-bold">$ {stats.totalAmount.toLocaleString()}</p>
        </div>

        <div className="bg-[#022c36] p-6 rounded-xl shadow-md w-full max-w-sm text-center">
          <h4 className="text-[#c0e640] font-bold mb-2">📈 Total Shares</h4>
          <p className="text-3xl font-bold">{stats.totalShares}</p>
        </div>

        <div className="bg-[#022c36] p-6 rounded-xl shadow-md w-full max-w-sm text-center">
          <h4 className="text-[#c0e640] font-bold mb-2">🔄 Asset Divisions</h4>
          <p className="text-3xl font-bold">{stats.totalSubInvestments}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        <div className="bg-[#022c36] rounded-xl p-4">
          <Bar data={chartData} />
        </div>

        <div ref={canvasRef} className="rounded-xl bg-[#022c36] flex justify-center items-center"></div>
      </div>
    </div>
  );
}
