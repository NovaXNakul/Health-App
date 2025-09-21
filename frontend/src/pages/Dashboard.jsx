import React, { useEffect, useState } from "react";
import DashboardStats from '../components/DashboardStats';
import UpcomingAppointments from '../components/UpcomingAppoitments';
import RecentPatients from '../components/RecentPatients';

const Dashboard = () => {
  const [user, setUser] = useState();

  const getUser = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/user', {
        method: 'GET',
      });
      const data = await response.json();
      setUser(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getUser();
  }, []);

  // Updated Recent Patients data with Indian names
  const recentPatientsData = [
    { id: 1, name: 'Anjali Sharma', condition: 'Hypertension', lastVisit: '2024-01-10' },
    { id: 2, name: 'Vikram Singh', condition: 'Diabetes', lastVisit: '2024-01-08' },
    { id: 3, name: 'Pooja Desai', condition: 'Heart Disease', lastVisit: '2024-01-12' },
  ];

  return (
    <div className="min-h-screen p-6 bg-emerald-50 contact-section-bg fade-in">
      <style>
        {`
        .contact-section-bg {
          background-color: #e0f2f1;
          background-image:
              linear-gradient(rgba(255,255,255,0.6) 2px, transparent 2px),
              linear-gradient(90deg, rgba(255,255,255,0.6) 2px, transparent 2px);
          background-size: 40px 40px;
          background-blend-mode: overlay;
        }

        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        .fade-in {
          animation: fade-in 0.5s ease-in-out;
        }
        `}
      </style>
      <div className="max-w-7xl mx-auto py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-lg text-gray-600 mt-2">Welcome back, Dr. Anjali. Here's your hospital overview.</p>
        </div>
        
        <DashboardStats/>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          <div className="lg:col-span-2">
            <RecentPatients patients={recentPatientsData} />
          </div>
          <div>
            <UpcomingAppointments/>
            <div className="mt-8">
              {/* <QuickActions /> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
