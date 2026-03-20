import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
export default function Dashboard(){
    const nav=useNavigate()
    const[name,setname]=useState("Jana")
    const[product,setproduct]=useState("Perfume")
    const[topup,settopup]=useState(100)
    const[sell,setsell]=useState(50)
    const[monthlyprofit,setmonthlyprofit]=useState(10000)
    const[weeklyprofit,setweeklyprofit]=useState(25000)
    const[file,setfile]=useState(null)
    function Verify(){
       if(name==""||product==""||topup==""||sell==""||monthlyprofit==""||weeklyprofit==""||file==null){
        alert("fill the empty field")
       }
       else{
        const imageURL = URL.createObjectURL(file);
        nav("/details",{state:{topup:topup,sell:sell,monthly:monthlyprofit,weekly:weeklyprofit,file:file,product:product,name:name,image:imageURL}})
       }
    }
    // return(
    //     <div className="dashboard">
    //     <h1 className="page seller">Seller Page</h1>
    //     <h3 className="page">Seller Name:</h3>
    //     <input type="text" value={name} className="pages"/>
    //     <br />
    //     <h3 className="page">Product Name:</h3>
    //     <input type="text" value={product} className="pages"/>
    //     <br />
    //     <input type="file" onChange={(e)=>setfile(e.target.files[0])} className="file"/>
    //     <h3 className="page">Stock Topup:</h3>
    //     <input type="number" value={topup} className="pages" />
    //     <h3 className="page">Stock Sell:</h3>
    //     <input type="number" value={sell} className="pages"/>
    //     <h3 className="page">Monthly Profit:</h3>
    //     <input type="number" value={monthlyprofit} className="pages"/>
    //     <h3 className="page">Weekly profit:</h3>
    //     <input type="number" value={weeklyprofit} className="pages" />
    //     <br />
    //     <button onClick={Verify} className="button" ><b>Continue</b></button>
       
    //     </div>
    // )
}
// import { useEffect, useState } from "react"
// import { useNavigate } from "react-router-dom"
// export default function Dashboard(){
//     const nav=useNavigate()
//     const[name,setname]=useState("")
//     const[product,setproduct]=useState("")
//     const[topup,settopup]=useState()
//     const[sell,setsell]=useState()
//     const[monthlyprofit,setmonthlyprofit]=useState()
//     const[weeklyprofit,setweeklyprofit]=useState()
//     const[file,setfile]=useState(null)
//     function Verify(){
//        if(name==""||product==""||topup==""||sell==""||monthlyprofit==""||weeklyprofit==""||file==null){
//         alert("fill the empty field")
//        }
//        else{
//         const imageURL = URL.createObjectURL(file);
//         nav("/details",{state:{topup:topup,sell:sell,monthly:monthlyprofit,weekly:weeklyprofit,file:file,product:product,name:name,image:imageURL}})
//        }
//     }
//     return(
//         <div className="dashboard">
//         <h1 className="page seller">Seller Page</h1>
//         <h3 className="page">Seller Name:</h3>
//         <input type="text" onChange={(e)=>setname(e.target.value)} className="pages"/>
//         <br />
//         <h3 className="page">Product Name:</h3>
//         <input type="text" onChange={(e)=>setproduct(e.target.value)} className="pages"/>
//         <br />
//         <input type="file" onChange={(e)=>setfile(e.target.files[0])} className="file"/>
//         <h3 className="page">Stock Topup:</h3>
//         <input type="number" onChange={(e)=>settopup(e.target.value)} className="pages" />
//         <h3 className="page">Stock Sell:</h3>
//         <input type="number" onChange={(e)=>setsell(e.target.value)} className="pages"/>
//         <h3 className="page">Monthly Profit:</h3>
//         <input type="number" onChange={(e)=>setmonthlyprofit(e.target.value)} className="pages"/>
//         <h3 className="page">Weekly profit:</h3>
//         <input type="number" onChange={(e)=>setweeklyprofit(e.target.value)} className="pages" />
//         <br />
//         <button onClick={Verify} className="button" ><b>Continue</b></button>
//         <h3></h3>
//         </div>
//     )
// }