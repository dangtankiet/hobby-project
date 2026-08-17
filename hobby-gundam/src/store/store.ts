import {configureStore} from "@reduxjs/toolkit";
import sliderReducer from "./sliderSlice";  
const store = configureStore({
    reducer: {
        slider: sliderReducer
    }
});
export type RootState = ReturnType<typeof store.getState> // tự động tạo
// TypeScript tự infer ra type này
// type RootState = {
//   slider: SliderState       // từ sliderReducer
//   user: UserState           // nếu bạn có thêm userReducer
//   cart: CartState           // nếu bạn có thêm cartReducer
// } 
// ✅ Có autocomplete, biết state.slider có currentIndex, isPlaying...
//const currentIndex = useSelector((state: RootState) => state.slider.currentIndex)
// tương tự với dispatch
export type AppDispatch = typeof store.dispatch
export default store;