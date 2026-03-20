import React, { useState } from "react";
import "./App.css";
import sellerImg from "./assets/img.jpg";

export default function Details() {
  const [activeSection, setActiveSection] = useState("dashboard");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const seller = {
    name: "John Doe",
    company: "JD Electronics",
    image: sellerImg,
  };
 const stats = [
  {
    title: "Today",
    date: "20 Mar 2026",
    sales: "$400.55",
    orders: "41 / 45",
    refunds: "1",
    profit: "$260.79"
  },
  {
    title: "Yesterday",
    date: "19 Mar 2026",
    sales: "$445.55",
    orders: "47 / 50",
    refunds: "0",
    profit: "$68.63"
  },
  {
    title: "This Week",
    date: "Mar 15 - Mar 20",
    sales: "$1231.67",
    orders: "129 / 138",
    refunds: "2",
    profit: "$177.33"
  },
  {
    title: "This Month",
    date: "Mar 2026",
    sales: "$16,155.59",
    orders: "1604 / 1794",
    refunds: "54",
    profit: "$5858.69"
  }
];
  const products = [
    { name: "Smart Watch", units: 50, profit: "$16000" },
    { name: "Headphones", units: 32, profit: "$6000" },
  ];
  return (
    <div className="grid-container">      
      <div className="sidebar">
        <div className="profile">
        <img src={seller.image} alt="seller" className="img"/>
          <h3>{seller.name}</h3>
          <p className="para">{seller.company}</p>
        </div>

        <ul className="menu">
          <li 
            className={activeSection === "dashboard" ? "active" : ""}
            onClick={() => {
              setActiveSection("dashboard");
              setSelectedProduct(null);
            }}
          >
            Dashboard
          </li>
          <li 
            className={activeSection === "products" ? "active" : ""}
            onClick={() => {
              setActiveSection("products");
              setSelectedProduct(null);
            }}
          >
          Products
          </li>
          <li>Financial</li>
          <li>Profile</li>
          <li>Settings</li>
          <li>Help</li>
          <li>Security</li>
        </ul>
      </div>  
      <div className="content">
     {activeSection === "dashboard" && (
  <>
    <h2>Dashboard</h2>
    <div className="cards">
      {stats.map((item, index) => (
        <div key={index} className="card big-card">

          <div className="card-header">
            <h3>{item.title}</h3>
            <p>{item.date}</p>
          </div>
          <div className="card-body">
            <h2>{item.sales}</h2>
            <p>Sales</p>
            <div className="row-data">
              <span>Orders: {item.orders}</span>
              <span>Refunds: {item.refunds}</span>
            </div>
            <div className="profit">
              Net Profit: {item.profit}
            </div>
          </div>
        </div>
      ))}
    </div>
  </>
)}     
        {activeSection === "products" && (
          <div className="table-container">

            {!selectedProduct ? (
              <>
                <h2>Products</h2>

                <table>
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Units Sold</th>
                      <th>Profit</th>
                    </tr>
                  </thead>

                  <tbody>
                    {products.map((pro, i) => (
                      <tr 
                        key={i}
                        onClick={() => setSelectedProduct(pro)}
                        className="row"
                      >
                        <td>{pro.name}</td>
                        <td>{pro.units}</td>
                        <td>{pro.profit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            ) : (
              <div className="product-detail">
                <button onClick={() => setSelectedProduct(null)}>← Back</button>
                <h2>{selectedProduct.name}</h2>
                <p>Units: {selectedProduct.units}</p>
                <p>Profit: {selectedProduct.profit}</p>
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
}

// import React, { useState } from "react";
// import "./App.css";

// export default function Details() {

//   const [activeSection, setActiveSection] = useState("dashboard");

//   const seller = {
//     name: "John Doe",
//     company: "JD Electronics",
//     image: "https://via.placeholder.com/80",
//   };

//   const stats = [
//     { label: "Today Profit", value: "$2200", unitssold: 12,topup:100 },
//     { label: "Weekly Profit", value: "$8840", unitssold: 20, topup:(100-12) },
//     { label: "Monthly Profit", value: "$32000", unitssold: 50,topup:(100-32) },
//   ];

//   const products = [
//     { name: "Smart Watch", units: 50, profit: "$16000" },
//     { name: "Headphones", units: 32, profit: "$6000" },
//   ];

//   return (
//     <div className="dashboard">

      
//       <div className="sidebar">
//         <div className="profile">
//           <img src={seller.image} alt="seller" />
//           <h3>{seller.name}</h3>
//           <p>{seller.company}</p>
//         </div>

//         <ul className="menu">
//           <li onClick={() => setActiveSection("dashboard")}>Dashboard</li>
//           <li onClick={() => setActiveSection("products")}>Products</li>

//           <li>Financial</li>
//           <li>Profile</li>
//           <li>Settings</li>
//           <li>Help</li>
//           <li>Security</li>
//         </ul>
//       </div>

    
//       <div className="main-content">

       
//         {activeSection === "dashboard" && (
//           <>
//             <h2>Dashboard Overview</h2>

//             <div className="cards">
//               {stats.map((item, index) => (
//                 <div key={index} className="card">
//                   <h4>{item.label}</h4>
//                   <h2>{item.value}</h2>
//                   <p>Units Sold: {item.unitssold}</p>
//                   <p>total topup:{item.topup}</p>
//                 </div>
//               ))}
//             </div>
//           </>
//         )}

       
//         {activeSection === "products" && (
//           <div className="table-container">
//             <h2>Product Details</h2>
//             <table>
//               <thead>
//                 <tr>
//                   <th>Product</th>
//                   <th>Units Sold</th>
//                   <th>Profit</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {products.map((pro, i) => (
//                   <tr key={i}>
//                     <td>{pro.name}</td>
//                     <td>{pro.units}</td>
//                     <td>{pro.profit}</td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}

//       </div>
//     </div>
//   );
// }
// import React from "react";
// import { useLocation } from "react-router-dom";
// import "./App.css";

// export default function Details() {
//   const location = useLocation();
//   const data = location.state || {};

//   const {
//     topup = 200,
//     sell = 0,
//     monthly = 100000,
//     weekly = 10000,
//     product = "Product",
//     name = "Jana",
//     company = "ABC Company",
//     image = null,
//   } = data;

//   const stats = [
//     {
//       label: "Today",
//       profit: `$${topup}`,
//       units: 20,
//       color: "#4a90e2",
//     },
//     {
//       label: "Weekly",
//       profit: `$${weekly}`,
//       units: 50,
//       color: "#48a9a6",
//     },
//     {
//       label: "Monthly",
//       profit: `$${monthly}`,
//       units: 100,
//       color: "#f5a623",
//     },
//   ];

//   return (
//     <div className="dashboard">
      
     
//       <div className="sidebar">
//         <div className="profile">
//           {image && <img src={image} alt="seller" />}
//           <h3>{name}</h3>
//           <p>{company}</p>
//         </div>

       
//         <ul className="menu">
//           <li>Dashboard</li>
//           <li>Products</li>

//           <li className="dropdown">Profile</li>
//           <li className="dropdown">Settings</li>
//           <li className="dropdown">Help & Security</li>
//         </ul>
//       </div>

      
//       <div className="main-content">
        
//         <h2>Seller Dashboard</h2>

//         <div className="cards">
//           {stats.map((stat, index) => (
//             <div key={index} className="card">
//               <div
//                 className="card-header"
//                 style={{ backgroundColor: stat.color }}
//               >
//                 {stat.label}
//               </div>
//               <div className="card-body">
//                 <h3>{stat.profit}</h3>
//                 <p>Units Sold: {stat.units}</p>
//               </div>
//             </div>
//           ))}
//         </div>

//         <div className="table-container">
//           <table>
//             <thead>
//               <tr>
//                 <th>Product</th>
//                 <th>Units Sold</th>
//                 <th>Profit</th>
//               </tr>
//             </thead>
//             <tbody>
//               <tr>
//                 <td className="product-info">
//                   {image && <img src={image} alt="prod" />}
//                   <span>{product}</span>
//                 </td>
//                 <td>{sell}</td>
//                 <td>${monthly}</td>
//               </tr>
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }

