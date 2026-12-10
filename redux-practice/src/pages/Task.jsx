// import { useSelector,useDispatch } from "react-redux";
// import { addTask,deleteTask,updateTask,toggleTask } from "../features/tasks/taskSlice";
// import { useState } from "react";
// import { logout } from "../features/auth/authSlice";
// import { useNavigate } from "react-router-dom";
// import { useEffect } from "react";
// import { fetchTasks } from "../features/tasks/taskSlice";
// import TaskItem from "../components/TaskItem";

// function Task(){
//     const [editId,setEditId]=useState(null)
//     const [editTitle,setEditTitle]=useState("")
//     const [search,setSearch]=useState("")
//     const [statusFilter, setStatusFilter] = useState("all")
//     const dispatch=useDispatch()
//     const navigate=useNavigate()
//     useEffect(()=>{
//         dispatch(fetchTasks())
//     },[dispatch])
//     const tasks=useSelector((state)=>state.tasks.tasks);
//     const loading=useSelector((state)=>state.tasks.loading);
//     const error=useSelector((state)=>state.tasks.error);
//     const searchfilteredTask=tasks.filter((task)=>{
//         return task.title.toLowerCase().includes(search.toLowerCase())
//     })
//     const filteredTask=searchfilteredTask.filter((task)=>{
//         if(statusFilter==="completed"){
//             return task.completed;
//         }
//         if(statusFilter==="pending"){
//             return !task.completed;
//         }
//         return true;
//     })
//     function handleaddTask(){
//      dispatch(addTask({
//         id:Date.now(),
//         title:"Learn React",
//         completed: false
//      }))
//     }
//     function handleDelete(id){
//         dispatch(deleteTask(id))
//     }
//     function handleEdit(task){
//       setEditId(task.id);
//       setEditTitle(task.title)
//     }
//     function handleUpdate(){
//         dispatch(updateTask({
//             id:editId,
//             title:editTitle
//         }))
//         setEditId(null);
//         setEditTitle("");
//     }
//     function handleToggle(id){
//         dispatch(toggleTask(id))
//     }
//     function handleLogout(){
//         dispatch(logout());
//         navigate("/")
//     }
//     return (
//         <div>
//             <h1>My task page</h1>
//             {loading && <p>Loading Task...</p>}
//             {error && <p>{error}</p>}
//             <button onClick={handleLogout}>Logout</button>
//              <button onClick={handleaddTask}>Add Task</button>
//              <input
//              placeholder="Search here"
//              value={search}
//              onChange={(e)=>setSearch(e.target.value)}
//              />
//              <select
//                 value={statusFilter}
//                onChange={(e)=>setStatusFilter(e.target.value)}
//                 >
//                     <option value="all">All Task</option>
//                     <option value="completed">Completed</option>
//                     <option value="pending">Pending</option>
//              </select>
//             {filteredTask.map((task)=>(
//                 <div key={task.id}>
//                     {editId===task.id ? (
//                         <div>
//                             <input 
//                             value={editTitle}
//                             onChange={(e)=>setEditTitle(e.target.value)}
//                             />
//                             <button onClick={handleUpdate}>Update</button>
//                         </div>):(<div>
//                             {/* <h3>{task.title}</h3> */}
//                             <TaskItem task={task} />
//                             <button onClick={()=>handleEdit(task)}>edit</button>
//                             <button onClick={() => handleToggle(task.id)}>
//     {task.completed ? "Mark Pending" : "Mark Completed"}
// </button>
//                             <button onClick={()=>handleDelete(task.id)}>Delete</button>
//                         </div>)
//                     }
                
//                 </div>
//             ))}
//         </div>
//     )
// }
// export default Task;
import { useDispatch,useSelector } from "react-redux";
import { useState } from "react";
import Navbar from "../components/Navbar";
import { addTask,deleteTask,toggleTask } from "../features/tasks/taskSlice";
function Task() {
    const [title,setTitle]=useState("")
    const dispatch=useDispatch()
    const tasks=useSelector((state)=>state.tasks.tasks)
    function handleAdd(){
        if(!title.trim()) return
        dispatch(addTask({
            id:Date.now(),
            title:title,
            completed:false
        }))
        setTitle("");
    }
    return (
        <div>
            <Navbar/>
            <h1>My Task Dashboard</h1>
            <input
            value={title}
            onChange={(e)=>setTitle(e.target.value)}
            />
       <button onClick={handleAdd}>Add Task</button>
       {tasks.map((task)=>(
        <div key={task.id}>
        <h2>{task.title}</h2>
        <button onClick={()=>dispatch(deleteTask(task.id))}>Delete Task</button>
        <button onClick={()=>dispatch(toggleTask(task.id))}>{task.completed?"completed":"pending"}</button>
        </div>
       ))}
        </div>
    )
}

export default Task;