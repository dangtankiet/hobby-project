import { useDispatch,useSelector } from "react-redux"
import type { RootState } from "../../store/store";
import { nextSlice,goToSlide,setTotalSlices,toggleAutoPlay,prevSlice } from "../../store/sliderSlice";
import { useEffect } from "react";
import { Link } from "react-router-dom";

interface slide{
    id: number;
    image: string;
    title: string;

}

const slides: slide[] = [
  { id: 1, image: 'https://picsum.photos/seed/picsum/200/300', title: 'Slide 1' },
  { id: 2, image: 'https://picsum.photos/200/300?grayscale', title: 'Slide 2' },
  { id: 3, image: 'https://picsum.photos/id/237/200/300', title: 'Slide 3' },
  { id: 4, image: 'https://picsum.photos/seed/picsum/200/300', title: 'Slide 1' },
  { id: 5, image: 'https://picsum.photos/seed/picsum/200/300', title: 'Slide 1' }
]
export const Slider = ()=>{
const dispatch = useDispatch();
const { currentIndex,isPlaying } = useSelector((state: RootState) => state.slider) // trỏ đến store để lấy
useEffect(
  ()=>{
    if(!isPlaying)
        return 
        const timer = setInterval(()=> dispatch(nextSlice()),1500) 
        console.log(timer)
    
    return () => {clearInterval(timer)}
  },[]
)

return(
 <div className="relative w-full overflow-hidden rounded-xl">
      {/* Slides */}
      <div
        className="flex transition-transform duration-500 ease-in-out "
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {slides.map((slide) => (
          <div key={slide.id} className="min-w-full h-64 flex-shrink-0 relative">
            <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
            <button className="absolute bottom-6 left-6 bg-black text-white px-6 py-3 rounded-full"><Link to="/Login">Đi tới trang liên lạc</Link></button>
            <h1 className="absolute bottom-4 left-4">abc</h1>
          </div>
        ))}
      </div>

      {/* Prev / Next */}
      <button
        onClick={() => dispatch(prevSlice())}
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 text-white px-3 py-1 rounded"
      >
        ‹
      </button>
      <button
        onClick={() => dispatch(nextSlice())}
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 text-white px-3 py-1 rounded"
      >
        ›
      </button>
      {/* Dots */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => dispatch(goToSlide(i))}
            className={`w-2 h-2 rounded-full transition-all ${
              i === currentIndex ? 'bg-white scale-125' : 'bg-white/50'
            }`}
          />
        ))}
      </div>

    </div>
)
}