import { Slider } from "../../components/Slider/Slider";
import { toast,ToastContainer } from 'react-toastify';
import { ProductCard } from "../../components/Product/ProductCard";


export default function Home() {


  return (
    <div className="container w-full h-full">
      <div className="flex flex-col gap-4 ">
        {/* <ProductCard product={} /> */}
        <Slider></Slider>
      </div>
    </div>
  );
}