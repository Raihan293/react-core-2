import { use } from "react"

export default function Friends({friendsData}){
    const friends = use (friendsData);
    return(
        <div>
            <h3>Friends:{friends.length} </h3>
        </div>
    )
}