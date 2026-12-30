'use client';

import { useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function DashboardW07Page() {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/graph-subquery')
      .then((res) => res.json())
      .then((result) => setData(Array.isArray(result) ? result : []));
  }, []);

  const chartData = {
    labels: data.map((item) => item.distributor),
    datasets: [
      {
        label: 'จำนวนภาพยนตร์ที่รายได้เปิดตัวสูงกว่าค่าเฉลี่ย (เรื่อง)',
        data: data.map((item) => Number(item.above_avg_count)),
        backgroundColor: 'rgba(153, 102, 255, 0.7)',
        borderColor: 'rgba(153, 102, 255, 1)',
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8 text-gray-800">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow">
        <h1 className="text-2xl font-bold mb-2 text-center">
          Dashboard w07: SQL Sub Query
        </h1>
        <p className="text-center text-gray-600 mb-6">
          10 ค่ายหนังที่มีจำนวนภาพยนตร์ทำรายได้เปิดตัวสูงกว่าค่าเฉลี่ยทั้งหมด
        </p>
        <Bar data={chartData} />
      </div>
    </div>
  );
}