// import { useNavigate } from "react-router-dom";
// import {login} from "../features/auth/authSlice"
// import { useDispatch } from "react-redux";
// import { useState } from "react";
// function Login(){
//     const navigate = useNavigate();
//     const dispatch=useDispatch();
//     const [email,setEmail]=useState("");
//     const [password,setPassword]=useState("");
//     function handleSubmit(e){
// e.preventDefault();
// if(email && password){
// dispatch(login());
// navigate("/task")
// }
//     }
//     return (
//         <div>
//             <h1>Login Page</h1>
//             <form onSubmit={handleSubmit}>
// <input
// placeholder="Enter email"
// value={email}
// onChange={(e)=>setEmail(e.target.value)}
// />
// <input
// placeholder="Enter password"
// value={password}
// onChange={(e)=>setPassword(e.target.value)}
// />
// <button type="submit">Login</button>

//             </form>
//         </div>
//     )
// }
// export default Login;
import { useNavigate } from "react-router-dom";
import {useDispatch} from "react-redux"
import { useState } from "react";
import {login} from "../features/auth/authSlice"

function Login(){
    const navigate=useNavigate()
    const dispatch=useDispatch();
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("")
    function handleSubmit(e){
      e.preventDefault();
      if(email && password){
        dispatch(login({
            email:email
        }))
        navigate("/task")
      }
    }
    return (
        <div>
            <h1>Login Page</h1>
            <form onSubmit={handleSubmit}>
                <input
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
                />
                <input
                type="password"
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
                />
            <button type="submit">Submit</button>
            </form>
        </div>
    )
}
export default Login;
