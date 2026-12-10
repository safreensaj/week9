// import { createSlice } from "@reduxjs/toolkit";

// const auth=createSlice({
//     name:"auth",
//     initialState:{
//         isLoggedIn:false
//     },
//     reducers:{
//        login:(state)=>{
//   state.isLoggedIn=true;
//        },
//        logout:(state)=>{
//   state.isLoggedIn=false;
//        },
//     }
// })
// export default auth.reducer;
// export const {login,logout}=auth.actions

import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
    name: "auth",
    initialState: {
        isLoggedIn: false,
        user: null
    },
    reducers: {
        login: (state, action) => {
            state.user = action.payload;
            state.isLoggedIn = true;
        },
        logout: (state) => {
            state.isLoggedIn = false;
            state.user = null;
        }
    }
})
export const { login, logout } = authSlice.actions;
export default authSlice.reducer;