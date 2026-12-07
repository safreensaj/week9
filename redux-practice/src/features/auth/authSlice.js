import { createSlice } from "@reduxjs/toolkit";

const auth=createSlice({
    name:"auth",
    initialState:{
        isLoggedIn:false
    },
    reducers:{
       login:(state)=>{
  state.isLoggedIn=true;
       },
       logout:(state)=>{
  state.isLoggedIn=false;
       },
    }
})
export default auth.reducer;
export const {login,logout}=auth.actions