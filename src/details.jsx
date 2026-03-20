import React from "react";
import { useLocation } from "react-router-dom";
import "./App.css"; // Ensure you add the CSS below

export default function Details() {
  const location = useLocation();
  const data = location.state || {};

  // Destructuring based on your existing data plus image fields
  const { 
    topup = 0, 
    sell = 0, 
    monthly = 0, 
    weekly = 0, 
    product = "Product", 
    name = "User Name", 
    image = null 
  } = data;

  // Mock data for the "Today/Yesterday" comparison style seen in image
  const stats = [
    { label: "Today", sales: "$400.55", units: "41/45", refunds: 1, adCost: "-$71.15", profit: "-$60.79", color: "#4a90e2" },
    { label: "Yesterday", sales: "$445.55", units: "47/50", refunds: 0, adCost: "-$39.75", profit: "$218.63", color: "#f5f7f9" },
    { label: "Month to date", sales: `$${monthly}`, units: sell, refunds: 2, adCost: "-$143.59", profit: "$177.33", color: "#48a9a6" },
  ];

  return (
    <div className="dashboard-wrapper">
      {/* 1. Metric Tiles Section */}
      <div className="tiles-container">
        {stats.map((stat, index) => (
          <div key={index} className="metric-card">
            <div className="card-header" style={{ backgroundColor: stat.color }}>
              <span>{stat.label}</span>
            </div>
            <div className="card-body">
              <div className="main-stat">
                <small>Sales</small>
                <h3>{stat.sales}</h3>
              </div>
              <div className="sub-stats">
                <div><small>Orders / Units</small><p>{stat.units}</p></div>
                <div><small>Refunds</small><p className="blue-text">{stat.refunds}</p></div>
              </div>
              <div className="sub-stats">
                <div><small>Adv. cost</small><p>{stat.adCost}</p></div>
                <div><small>Est. payout</small><p>$88.51</p></div>
              </div>
              <div className="sub-stats">
                <div><small>Gross profit</small><p>{stat.profit}</p></div>
                <div><small>Net profit</small><p className="red-text">-$260.79</p></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 2. Product Table Section */}
      <div className="table-container">
        <div className="table-header">
          <span>Today</span> | <span>Products</span> | <span>Order Items</span>
        </div>
        <table className="product-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Units sold</th>
              <th>Refunds</th>
              <th>Sales</th>
              <th>Ads</th>
              <th>Net Profit</th>
              <th>ROI</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="product-info">
                {image && <img src={image} alt="prod" className="table-img" />}
                <div>
                  <strong>{product}</strong>
                  <br />
                  <small>{name}</small>
                </div>
              </td>
              <td>{sell}</td>
              <td>1</td>
              <td>$260.71</td>
              <td>-$52.96</td>
              <td className="green-text">$94.47</td>
              <td>434%</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
// import React, { useEffect, useState } from "react";
// import { useLocation } from "react-router-dom";
// import { 
//   BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell 
// } from "recharts";

// export default function Details() {
//   const location = useLocation();
//   const data = location.state || {}; 
  
  
//   const { topup = 0, sell = 0, monthly = 0, weekly = 0, product = "Product",name="name",image = null} = data;

//   const [activeTab, setActiveTab] = useState("topup");
//   const [file, setFile] = useState(null);

//   const chartData = [
//     { name: "Monthly Profit", value: monthly, color: "#8884d8" },
//     { name: "Weekly Profit", value: weekly, color: "#82ca9d" },
//   ];

//   const renderContent = () => {
//     switch (activeTab) {
//       case "topup":
//         return (
//           <div className="stats-card">
//             <h3>Stock Management</h3>
//             <p className="stat-value">{topup}</p>
//             <span className="stat-label">Total Units Topped Up</span>
//           </div>
//         );
//       case "sell":
//         return (
//           <div className="stats-card">
//             <h3>Sales Performance</h3>
//             <p className="stat-value">{sell}</p>
//             <span className="stat-label">Total Units Sold</span>
//           </div>
//         );
//       case "profit":
//         return (
//           <div className="graph-container">
//             <h3>Profit Analysis</h3>
//             <ResponsiveContainer width="100%" height={300}>
//               <BarChart data={chartData}>
//                 <CartesianGrid strokeDasharray="3 3" vertical={false} />
//                 <XAxis dataKey="name" />
//                 <YAxis />
//                 <Tooltip />
//                 <Bar dataKey="value" radius={[4, 4, 0, 0]}>
//                   {chartData.map((entry, index) => (
//                     <Cell key={`cell-${index}`} fill={entry.color} />
//                   ))}
//                 </Bar>
//               </BarChart>
//             </ResponsiveContainer>
//           </div>
//         );
//       default:
//         return null;
//     }
//   };

//   return (
//     <div className="dashboard-container">
      
//       <aside className="sidebar">
//         <div className="profile-section">
//           {image && <img src={image} alt={product} className="avatar img" />}
       
//           <h2>{product.toUpperCase()}</h2>
//           <h2><i>{name}</i></h2>
//         </div>
//         <nav className="nav-menu">
//           <button 
//             className={activeTab === "topup" ? "active" : ""} 
//             onClick={() => setActiveTab("topup")}
//           >
//             Stock Top Up
//           </button>
//           <button 
//             className={activeTab === "sell" ? "active" : ""} 
//             onClick={() => setActiveTab("sell")}
//           >
//             Stock Sold
//           </button>
//           <button 
//             className={activeTab === "profit" ? "active" : ""} 
//             onClick={() => setActiveTab("profit")}
//           >
//             Profit Insights
//           </button>
//         </nav>
//       </aside>

  
//       <main className="main-content">
//         <header className="content-header">
//           <h1 className="pro">Product Details: {activeTab.toUpperCase()}</h1>
//         </header>
//         <section className="display-area">
//           {renderContent()}
//         </section>
//       </main>
//     </div>
//   );
// }
