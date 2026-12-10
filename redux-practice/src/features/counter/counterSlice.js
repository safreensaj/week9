// import { createSlice } from "@reduxjs/toolkit";
// const counterSlice = createSlice({
//     name:"counter",
//     initialState:{
//         count:0
//     },
//     reducers:{
//         increment:(state)=>{
//             state.count+=1
//         },
//         decrement:(state)=>{
//             state.count-=1
//         },
//         reset:(state)=>{
//             state.count=0
//         },
//         incrementBy:(state,action)=>{
//             state.count+=action.payload
//         },
//         decrementBy:(state,action)=>{
//             state.count-=action.payload
//         }
//     }
// })
// export const {increment,decrement,reset,incrementBy,decrementBy}=counterSlice.actions;
// export default counterSlice.reducer;
import { createSlice } from "@reduxjs/toolkit";

const counterSlice=createSlice({
    name:"counterSlice",
    initialState:{
        count:0
    },
    reducers:{
        increment:(state)=>{
            state.count+=1
        },
        decrement:(state)=>{
            state.count-=1
        },
        reset:(state)=>{
            state.count=0
        }
    }
})
export const {increment,decrement,reset}=counterSlice.actions;
export default counterSlice.reducer;