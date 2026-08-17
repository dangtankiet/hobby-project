import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

type Direction = 'next' | 'prev'
interface SliderState{
  currentIndex: number
  isPlaying: boolean
  direction: Direction
  totalSlides: number
}
const initialState: SliderState = {
    currentIndex: 0,
    isPlaying: true,
    direction: 'next',
    totalSlides: 5
}

const slideSlice = createSlice({
    name: 'slider',
    initialState,
    reducers: {
        nextSlice: (state: SliderState) =>{ //action
            state.direction ='next'
            state.currentIndex = (state.currentIndex + 1) % state.totalSlides
        },
        prevSlice: (state: SliderState) =>{
            state.direction ='prev'
            state.currentIndex = (state.currentIndex -1 + state.totalSlides) % state.totalSlides

        },
        goToSlide: (state: SliderState, action: PayloadAction<number>) =>{
            state.currentIndex = action.payload
        },
        toggleAutoPlay: (state: SliderState) =>{
            state.isPlaying = !state.isPlaying // ko xài
        },
        setTotalSlices: (state: SliderState,action: PayloadAction<number>) =>{
            state.totalSlides = action.payload
        }
    }
})

 const sliderReducer = slideSlice.reducer // import store
 export default sliderReducer
 export const {nextSlice,prevSlice,goToSlide,setTotalSlices,toggleAutoPlay} = slideSlice.actions
 
