import React from 'react';
import './SellerDashboard.css';
import { FaStore, FaBoxOpen, FaShoppingCart, FaEye, FaClock, FaStar, FaComments, FaInfoCircle, FaCheckCircle, FaChartLine } from 'react-icons/fa';
import { useSelector } from 'react-redux';
import { useSellerDashboardStats } from '../../../hooks/useDashboardStats';
import { useSellerScoreboard } from '../../../hooks/useSellerFeatures';
import Chart from 'react-apexcharts';

const SellerDashboard = () => {
  const { seller: user } = useSelector((state) => state.auth);

  const { data: stats = {
    properties: 0,
    activeListings: 0,
    inactiveListings: 0,
    boostedProperties: 0,
    views: 0,
    leads: 0,
    unreadMessages: 0,
    inquiries: 0,
    pendingInquiries: 0,
    propertyDistribution: [],
    inquiriesTrend: [],
    performanceRadar: []
  }, isLoading } = useSellerDashboardStats(user?.token);

  const { data: scoreboard = [] } = useSellerScoreboard(user?.token);
  const myScoreboard = scoreboard.find(s => s._id === user?._id) || { soldCount: 0, rentedCount: 0 };

  const statItems = [
    { title: 'Total Properties', value: stats.properties, icon: <FaBoxOpen />, color: '#00d4a1', bg: 'rgba(0, 212, 161, 0.1)' },
    { title: 'Active Listings', value: stats.activeListings, icon: <FaCheckCircle />, color: '#3b82f6', bg: 'rgba(59, 130, 246, 0.1)' },
    { title: 'Total Agencies', value: stats.agencies || 0, icon: <FaStore />, color: '#a855f7', bg: 'rgba(168, 85, 247, 0.1)' },
    { title: 'Boosted / Featured', value: stats.boostedProperties, icon: <FaStar />, color: '#eab308', bg: 'rgba(234, 179, 8, 0.1)' },
    { title: 'Total Views', value: stats.views, icon: <FaEye />, color: '#00d4a1', bg: 'rgba(0, 212, 161, 0.1)' },
    { title: 'Total Leads', value: stats.leads, icon: <FaShoppingCart />, color: '#3b82f6', bg: 'rgba(59, 130, 246, 0.1)' },
    { title: 'Unread Messages', value: stats.unreadMessages, icon: <FaComments />, color: '#f97316', bg: 'rgba(249, 115, 22, 0.1)' },
    { title: 'Total Inquiries', value: stats.inquiries, icon: <FaInfoCircle />, color: '#94a3b8', bg: 'rgba(148, 163, 184, 0.1)' },
  ];

  // Chart Configs
  const donutOptions = {
    chart: { type: 'donut', background: 'transparent', foreColor: '#94a3b8' },
    theme: { mode: 'dark' },
    labels: ['Properties Sold', 'Properties Rented'],
    colors: ['#00d4a1', '#3b82f6'],
    legend: { position: 'bottom', fontSize: '13px', fontFamily: 'Inter' },
    stroke: { show: false },
    plotOptions: { pie: { donut: { size: '75%', labels: { show: true, total: { show: true, label: 'Total Deal Value', color: '#94a3b8' }, value: { color: '#fff' } } } } },
    dataLabels: { enabled: false }
  };
  const donutSeries = [myScoreboard.soldCount, myScoreboard.rentedCount];

  const areaOptions = {
    chart: { type: 'area', background: 'transparent', toolbar: { show: false }, animations: { enabled: true, speed: 1000 } },
    theme: { mode: 'dark' },
    colors: ['#00d4a1'],
    dataLabels: { enabled: false },
    stroke: { curve: 'smooth', width: 3 },
    xaxis: { 
        categories: stats.inquiriesTrend.map(d => d.date),
        axisBorder: { show: false },
        axisTicks: { show: false },
        labels: { style: { colors: '#94a3b8' } }
    },
    yaxis: { labels: { style: { colors: '#94a3b8' } } },
    grid: { borderColor: 'rgba(255, 255, 255, 0.05)', strokeDashArray: 4 },
    fill: { type: 'gradient', gradient: { shadeIntensity: 1, opacityFrom: 0.4, opacityTo: 0.1, stopS: [0, 90, 100] } }
  };
  const areaSeries = [{ name: 'Inquiries', data: stats.inquiriesTrend.map(d => d.value) }];

  const barOptions = {
    chart: { type: 'bar', background: 'transparent', toolbar: { show: false } },
    theme: { mode: 'dark' },
    plotOptions: { bar: { borderRadius: 8, columnWidth: '45%', distributed: true } },
    dataLabels: { enabled: false },
    colors: ['#00d4a1', '#3b82f6', '#a855f7'],
    xaxis: { 
        categories: ['Views', 'Leads', 'Inquiries'],
        axisBorder: { show: false },
        axisTicks: { show: false },
        labels: { style: { colors: '#94a3b8' } }
    },
    yaxis: { labels: { style: { colors: '#94a3b8' } } },
    grid: { show: false },
    legend: { show: false }
  };
  const barSeries = [{
    name: 'Stats',
    data: [stats.views, stats.leads, stats.inquiries]
  }];

  const radarOptions = {
    chart: { type: 'radar', background: 'transparent', toolbar: { show: false } },
    theme: { mode: 'dark' },
    colors: ['#00d4a1'],
    xaxis: { 
        categories: stats.performanceRadar.map(d => d.subject),
        labels: { style: { colors: '#94a3b8' } }
    },
    yaxis: { show: false },
    plotOptions: { radar: { polygons: { strokeColors: 'rgba(255, 255, 255, 0.05)', fill: { colors: ['transparent', 'transparent'] } } } },
    fill: { opacity: 0.3 }
  };
  const radarSeries = [{
    name: 'Performance',
    data: stats.performanceRadar.map(d => d.A)
  }];

  return (
    <div className="seller-dashboard animate-fade-in">
      <div className="dashboard-header-modern mb-5">
        <div className="welcome-section">
          <h1 className="welcome-title">Dashboard Overview</h1>
          <p className="welcome-subtitle">Welcome back, {user ? user.name : 'Seller'}! Here's what's happening today.</p>
        </div>
        <div className="header-date-pill">
          <FaClock className="me-2" /> {new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}
        </div>
      </div>

      {isLoading && <div className="p-5 text-center text-muted"><div className="spinner-border text-primary"></div></div>}

      {/* Stats Grid */}
      <div className="stats-grid-modern mb-5">
        {statItems.map((stat, index) => (
          <div className="stat-card-modern" key={index}>
            <div className="stat-card-inner">
              <div className="stat-icon-box" style={{ backgroundColor: stat.bg, color: stat.color }}>
                {stat.icon}
              </div>
              <div className="stat-info">
                <div className="stat-label">{stat.title}</div>
                <div className="stat-value-large">{stat.value}</div>
                <div className="stat-trend positive">
                  <span className="trend-arrow">↑</span> 12% <span className="trend-label">Last month</span>
                </div>
              </div>
            </div>
            <div className="stat-card-chart-mini">
              <div className="sparkline-bar" style={{ height: '40%', background: stat.color }}></div>
              <div className="sparkline-bar" style={{ height: '60%', background: stat.color }}></div>
              <div className="sparkline-bar" style={{ height: '30%', background: stat.color }}></div>
              <div className="sparkline-bar" style={{ height: '80%', background: stat.color }}></div>
              <div className="sparkline-bar" style={{ height: '50%', background: stat.color }}></div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="charts-grid-modern">
        {/* Market Performance */}
        <div className="chart-card-modern">
          <div className="chart-header-modern">
            <h4 className="chart-title-modern">Status Analysis</h4>
            <FaInfoCircle className="text-secondary" />
          </div>
          <div className="chart-content-modern">
            <Chart options={radarOptions} series={radarSeries} type="radar" height={320} />
          </div>
        </div>

        {/* Revenue Generation (Bar chart replacement) */}
        <div className="chart-card-modern lg-col">
          <div className="chart-header-modern">
            <h4 className="chart-title-modern">Revenue Generation</h4>
            <div className="chart-legend-fake">
              <span className="dot deals"></span> Deals
              <span className="dot value"></span> Deal value
            </div>
          </div>
          <div className="chart-content-modern">
            <Chart options={barOptions} series={barSeries} type="bar" height={320} />
          </div>
        </div>

        {/* Weekly Inquiry Trends */}
        <div className="chart-card-modern">
          <div className="chart-header-modern">
            <h4 className="chart-title-modern">Weekly Trends</h4>
          </div>
          <div className="chart-content-modern">
            <Chart options={areaOptions} series={areaSeries} type="area" height={320} />
          </div>
        </div>

        {/* Listing Mix */}
        <div className="chart-card-modern">
          <div className="chart-header-modern">
            <h4 className="chart-title-modern">Deal Distribution</h4>
          </div>
          <div className="chart-content-modern">
            <Chart options={donutOptions} series={donutSeries} type="donut" height={320} />
          </div>
        </div>
      </div>

      {/* Explore Grid Mockup (like reference) */}
      <div className="mt-5 mb-4 d-flex justify-content-between align-items-center">
        <h3 className="section-title-modern">Explore Your Properties</h3>
        <button className="btn-view-all">View All</button>
      </div>

      <div className="property-mock-grid">
         {[1,2,3,4].map(i => (
             <div key={i} className="property-mock-card">
                 <div className="property-mock-img">
                     <div className="property-badge-mock">New</div>
                 </div>
                 <div className="property-mock-body">
                     <div className="property-mock-header">
                        <div className="property-mock-info">
                            <h5 className="property-mock-name">Sunset Retreat Villa</h5>
                            <p className="property-mock-loc">Austin, Texas</p>
                        </div>
                        <div className="property-mock-price">$7,548</div>
                     </div>
                     <div className="property-mock-footer">
                         <span><FaBoxOpen className="me-1" /> 3</span>
                         <span><FaEye className="me-1" /> 2</span>
                         <span><FaChartLine className="me-1" /> 1400 sqft</span>
                     </div>
                 </div>
             </div>
         ))}
      </div>
    </div>
  );
};

export default SellerDashboard;

