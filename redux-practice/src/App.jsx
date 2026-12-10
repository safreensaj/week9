// import { lazy, Suspense } from "react";
// const Task=lazy(()=>import("./pages/Task"));
// const Login=lazy(()=>import("./pages/Login"));
// import ProtectedRoute from "./components/protectedRoute";
// import { Route, Routes } from "react-router-dom";

// function App(){
//   return (
//     <Suspense fallback={<h2>Loading</h2>}>
//     <Routes>
//       <Route path="/" element={<Login/>}/>
//       <Route path="/task" element={
//         <ProtectedRoute>
//           <Task/>
//         </ProtectedRoute>
//       }/>
//     </Routes>
//     </Suspense>
//   )
// }
// export default App;
import { Routes,Route } from "react-router-dom";
import Task from "./pages/Task";
import Login from "./pages/Login";
function App(){
  return (
    <Routes>
      <Route path="/task" element={<Task/>}/>
      <Route path="/" element={<Login/>}/>
    </Routes>
  
  )
}
export default App;