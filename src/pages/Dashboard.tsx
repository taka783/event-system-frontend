import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import {
  getEventParticipation,
  getMonthlyParticipants,
  EventParticipation,
  MonthlyParticipants,
} from '../mock/dashboard';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
} from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

const DashboardPage: React.FC = () => {
  const [eventData, setEventData] = useState<EventParticipation[]>([]);
  const [monthlyData, setMonthlyData] = useState<MonthlyParticipants[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const events = await getEventParticipation();
      const monthly = await getMonthlyParticipants();
      setEventData(events);
      setMonthlyData(monthly);
    };
    fetchData();
  }, []);

  // 円グラフ用
  const pieData = {
    labels: eventData.map((e) => e.eventType),
    datasets: [
      {
        label: '参加人数',
        data: eventData.map((e) => e.count),
        backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56'],
        hoverOffset: 10,
      },
    ],
  };

  // 棒グラフ用
  const barData = {
    labels: monthlyData.map((m) => m.month),
    datasets: [
      {
        label: '参加者人数',
        data: monthlyData.map((m) => m.count),
        backgroundColor: '#36A2EB',
      },
    ],
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <Header />
      <main style={{ maxWidth: 900, margin: '40px auto', padding: 20 }}>
        <h2>ダッシュボード</h2>
        <div
          style={{
            display: 'flex',
            gap: 40,
            flexWrap: 'wrap',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              width: '350px',
              background: '#fff',
              padding: 20,
              borderRadius: 8,
              boxShadow: '0 0 10px rgba(0,0,0,0.1)',
            }}
          >
            <h3 style={{ textAlign: 'center' }}>イベント参加種類</h3>
            <Pie data={pieData} />
          </div>
          <div
            style={{
              width: '500px',
              background: '#fff',
              padding: 20,
              borderRadius: 8,
              boxShadow: '0 0 10px rgba(0,0,0,0.1)',
            }}
          >
            <h3 style={{ textAlign: 'center' }}>月ごとの参加者人数</h3>
            <Bar
              data={barData}
              options={{
                responsive: true,
                plugins: { legend: { display: false } },
                scales: { y: { beginAtZero: true } },
              }}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
