import React from "react";
import HeaderMenu from "./HeaderMenu";
import HeaderIcon from "./HeaderIcon";
import { Link } from "react-router-dom";
import logoImg from "../../assets/Images/Logo/Logo.webp";
export default function Header(){
    return(  
    <div className="grid grid-cols-[1fr_auto_1fr] items-center bg-[#080914]  shadow-md  w-full  items-center shadow-md  py-2 ">
      <div className=" justify-self-start ">
        <HeaderMenu />
      </div>
       <div className=" flex items-center justify-center ">
       <a href="/" ><img src={logoImg} alt="Logo" 
       className="transition-all 
       duration-300
       hover:scale-110
       hover:drop-shadow-[0_0_15px_#38bdf8] w-20 h-auto " /></a>
       {/* duration-300 hiệu ứng diễn ra 300ms, transtion giúp phóng to từ từ mượt hơn, hover tạo bóng, hover scale phóng tên lên 110 */}
      </div>
      <div className=" justify-self-end">
        <HeaderIcon />
      </div>
    </div>)
}