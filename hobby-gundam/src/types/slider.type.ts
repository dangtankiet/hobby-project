export interface Slider {
    id: number;
    image: string
    title: string
}
export type Direction = "next" | "prev"
//EX:
// Có thể là string HOẶC number
// type ID = string | number
// const id1: ID = 'abc'  
export interface SliderState{
    currentIndex: number
    isPlaying: boolean
    direction: Direction
    totalSlides: number
}