import React from "react";
import logoImg from "../../assets/Images/gundam_aerial.jpg";
import type { Product } from "../../types/product.types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {faCartPlus} from "@fortawesome/free-solid-svg-icons"
import { Link } from "react-router-dom";
interface ProductProps {
    product: Product
}
export const ProductCard = ({product}: ProductProps) => {
    return (
        <Link to={`/product/${product?.id}`} key = {product?.id}>
        <div className="relative w-[260px] h-auto overflow-hidden bg-white border flex flex-col rounded-2xl gap-4 p-2">
            <img src={product.image} alt="Gundam" className="w-[250px] h-[250px] rounded-2xl " />
           {product.isNew && <p className="absolute text-white text-xs p-0.5 font-bold top-2 right-3 w-8 h-8 rounded-full bg-red-600 flex items-center justify-center">
               New
            </p>}
           
            <div className="flex items-center justify-between p-2">
             
                <div>
                    <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-sm text-gray-400 line-through">{product.oldPrice}</span>
                        <span className="text-xs font-medium text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">
                            -10%
                        </span>
                    </div>
                    <p className="text-xl font-semibold text-gray-900">{product.price}</p>
                </div>

                <button className="w-11 h-11 rounded-xl bg-blue-600 flex items-center justify-center shadow-sm">
                    <FontAwesomeIcon icon={faCartPlus} style={{color: "white",}} />
                </button>
            </div>
        </div>
        </Link>
    )
}
