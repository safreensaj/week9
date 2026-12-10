// import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// export const fetchTasks=createAsyncThunk(
//   "tasks/fetchTasks",
//   async()=>{
// const response=await fetch( 
//    "https://jsonplaceholder.typicode.com/todos?_limit=10"
//   )
//   if(!response.ok){
//     throw new Error("Failed to fetch tasks")
//   }
//   return await response.json()
//   }
// )

// const taskSlice=createSlice({
//   name:"tasks",
//   initialState:{
//     tasks:[],
//     loading:false,
//     error:null
//   },
//   reducers:{
//      addTask:(state,action)=>{
//       state.tasks.push(action.payload);
//      },
//      deleteTask:(state,action)=>{
//       state.tasks=state.tasks.filter((task)=>{
//         return task.id!==action.payload
//       })
//      },
//     updateTask:(state,action)=>{
//       state.tasks=state.tasks.map((task)=>{
//         if(task.id===action.payload.id){
//           return {
//             ...task,
//             title:action.payload.title
//           }
//         }
//         return task;
//       });
//     },
//     toggleTask:(state,action)=>{
//       const task=state.tasks.find((task)=>{
//         return task.id===action.payload
//       })
//       if(task){
//       task.completed=!task.completed
//     }
//   } 
//   },
//   extraReducers:(builder)=>{
//     builder
//     .addCase(fetchTasks.pending,(state)=>{
//       state.loading=true;
//       state.error=null;
//     })
//     .addCase(fetchTasks.fulfilled,(state,action)=>{
//       state.loading=false;
//       state.tasks=action.payload;
//     })
//     .addCase(fetchTasks.rejected,(state,action)=>{
//       state.loading=false;
//       state.error=action.error.message
//     })
//   }
// })
// export const {addTask,deleteTask,updateTask,toggleTask}=taskSlice.actions;
// export default taskSlice.reducer;



import { createSlice } from "@reduxjs/toolkit";

const taskSlice=createSlice({
  name:"tasks",
  initialState:{
    tasks:[]
  },
  reducers:{
    addTask:(state,action)=>{
      state.tasks.push(action.payload)
    },
    deleteTask:(state,action)=>{
      state.tasks=state.tasks.filter((task)=>{
        return task.id!==action.payload
      })
    },
    toggleTask:(state,action)=>{
      const task=state.tasks.find((task)=>task.id===action.payload);
      if(task){
        task.completed=!task.completed
      }
    }
  }
})
export const {addTask,deleteTask,toggleTask}=taskSlice.actions;
export default taskSlice.reducer;
