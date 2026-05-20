import {NavLink} from "react-router-dom"
import {useContext} from "react"
import InterviewContext from "./contexts/interview.jsx"
const Nav=()=>{
    const {initialReviewedItems}=useContext(InterviewContext)
    return (<>
    <nav className="nav">
    <div>
        <NavLink to="/">About</NavLink></div>
    <div>
     <NavLink to="/reporting">Reporting</NavLink>
     <NavLink to="/pending">Pending/({initialReviewedItems?.filter(i=>i.interviewed== false).length}/{initialReviewedItems?.length})</NavLink>
    </div>
    </nav>
    </>
    )
}
export default Nav

// Context
// 1. Create Context
// 2. Provide
// 2. Consume