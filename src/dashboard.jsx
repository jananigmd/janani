// import { useEffect, useState } from "react"
// import { useNavigate } from "react-router-dom"
// export default function Dashboard(){
//     const nav=useNavigate()
//     const[name,setname]=useState("Jana")
//     const[product,setproduct]=useState("Perfume")
//     const[topup,settopup]=useState(100)
//     const[sell,setsell]=useState(50)
//     const[monthlyprofit,setmonthlyprofit]=useState(10000)
//     const[weeklyprofit,setweeklyprofit]=useState(25000)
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
// }