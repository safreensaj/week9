import { useDispatch,useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { addTask,fetchTasks,deleteTask,updateTask } from "../features/tasks/taskSlice";

function Dashboard(){
    const dispatch=useDispatch();
    const [taskTitle,setTaskTitle]=useState("");
    const {tasks,loading,error}=useSelector((state)=>state.tasks)
    const [editingTaskId, setEditingTaskId] = useState(null);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    useEffect(()=>{
        dispatch(fetchTasks());
    },[dispatch]);
    const handleAddtask=()=>{
        if(!taskTitle.trim()) return
        dispatch(addTask({
    id:Date.now(),
    title:taskTitle
}));
setTaskTitle("")
}
const handleUpdate=()=>{
    if(!taskTitle.trim()) return;
    dispatch(updateTask({
        id:editingTaskId,
        title:taskTitle
    }))
    setTaskTitle("");
setEditingTaskId(null);
}
const fillteredTask=tasks.filter((task)=>{
    return task.title.toLowerCase().includes(search.toLowerCase())
})
    return (
        <div>
<h1>Dashboard Page</h1>
 {loading && <p>Loading...</p>} 
   {error && <p>{error}</p>}
<input
type="text"
value={taskTitle}
onChange={(e)=>setTaskTitle(e.target.value)}
/>
<input
    type="text"
    placeholder="Search tasks..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
/>
<select 
value={statusFilter}
onChange={(e)=>setStatusFilter(e.target.value)}
>
    <option value="all">ALL</option>
<option value="completed">Completed</option>
<option value="pending">Pending</option>
</select>
{editingTaskId?(<button onClick={handleUpdate}>Update</button>):(<button onClick={handleAddtask}>Addtask</button>)}
{fillteredTask.map((task)=>(
    <div key={task.id}>{task.title}
    <button onClick={()=>{
        setEditingTaskId(task.id);
        setTaskTitle(task.title);
    }}>Edit</button>
    <button onClick={()=>dispatch(deleteTask(task.id))}>Delete</button>
    </div>
))}
        </div>
    )
}
export default Dashboard;