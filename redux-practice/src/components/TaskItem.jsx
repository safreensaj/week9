import { memo } from "react";
function TaskItem({task}){
    return (
        <div>
    <h1>{task.title}</h1>
        </div>
    )
}
export default memo(TaskItem);