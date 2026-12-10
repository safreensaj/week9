// import { useSelector, useDispatch } from "react-redux";
// import { logout } from "../features/auth/authSlice";

// function Navbar() {
//     const user = useSelector((state) => state.auth.user);
//     const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);

//     const dispatch = useDispatch();

//     return (
//         <div>
//             {user ? user.name : "Guest"}

//             {isLoggedIn && (
//                 <button onClick={() => dispatch(logout())}>
//                     Logout
//                 </button>
//             )}
//         </div>
//     );
// }

// export default Navbar;

import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {logout} from "../features/auth/authSlice"
import { useDispatch } from "react-redux";

function Navbar(){
    const navigate=useNavigate()
    const dispatch=useDispatch()
    const user=useSelector((state)=>state.auth.user)
    function handleLogout(){
        dispatch(logout());
        navigate("/")
    }
    return (
    <div>
          {user && (
          <>
          <h1>{user?user.email:"Guest"}</h1>
         <button onClick={handleLogout}>Logout</button>
         </>
          )}
          </div>
        )
}
export default Navbar;