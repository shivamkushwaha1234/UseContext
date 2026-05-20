import {useContext} from "react"
import InterviewContext from './contexts/interview.jsx'
const Pending=()=>{
    const {initialReviewedItems}=useContext(InterviewContext)
    console.log(initialReviewedItems);
    return(<>
    <h1>Pending</h1>
    <ul>
    {initialReviewedItems.map(i=>(<li key={i.url} style={{
        textDecoration:i.interviewed?"line-through":"none"
    }}>
        {i.url}
    </li>))}
    </ul>
    </>
    );
};
export default Pending