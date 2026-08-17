import React from "react";
import { FontAwesomeIcon, } from "@fortawesome/react-fontawesome";
import { faCircleUser,faChessBishop } from "@fortawesome/free-regular-svg-icons";
 export default function HeaderIcon() {
    return( 
     <div className="grid grid-cols-3 pt-1  pr-6">
    <a href="" className=" text-white pr-6">
     <FontAwesomeIcon icon={faChessBishop} style={{color: "rgb(255, 255, 255)",}} />
    </a>
    
    <a href="" className=" text-white pr-6">
     <FontAwesomeIcon icon={faChessBishop} style={{color: "rgb(255, 255, 255)",}} />
    </a>
    <a href="" className="text-white pl-2">
      <FontAwesomeIcon icon={faCircleUser} />
    </a>
    </div>)
}

