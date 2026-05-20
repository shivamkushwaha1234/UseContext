import InterviewContext from "./contexts/interview.jsx"
import {useContext} from "react"
const Reporting=()=>{
    const {initialReviewedItems}=useContext(InterviewContext)
    return (<>
    <h1>Reporting</h1>
    <h2>Total Items: const {initialReviewedItems.length}</h2>
    <h2>Pending Items: {initialReviewedItems?.filter(i=>i.interviewed== false).length}/{initialReviewedItems?.length}</h2>
    <h2>Reviewed Items: {initialReviewedItems?.filter(i=>i.interviewed).length}</h2>
    </>)
}
export default Reporting