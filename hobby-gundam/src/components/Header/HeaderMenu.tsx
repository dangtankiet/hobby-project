import React from "react";
import logoImg from "../../assets/Images/Logo/Logo.webp";
import { Link, Links } from "react-router-dom";
import { navbarMenu } from "../../Constant/Navbar";

export default function HeaderMenu(){
 
  return(
    <nav className=" container flex justify-between  ">
      {/* logo */}
     <div className="flex gap-2 py-2 items-center">
      <Link className="pl-2" to="/"><div className="text-[6 rem] font-bold">Gunpla Hobby</div></Link>
     </div>
      {/* menu */}
      <div>
        <ul className="flex gap-6 py-2 items-center text-gray-400 ">
          {navbarMenu.map((item)=> <li key={item.id}><Link to={item.link}>{item.name}</Link></li>)}
        </ul>
      </div>
      {/* icons */}
      {/* menu for mobile */}

    </nav>

    )
}