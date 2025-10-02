import { use } from "react";

export default function Users({fetchUsers}){
    const UserStyle={
            border :"2px solid yellow"
            
        }
    const showData = use (fetchUsers);
    console.log(showData);

    return (
        <div style={UserStyle}>
            <h3>Users:{showData.length} </h3>
        <p>Here is the message: {showData[1].name}</p>
        </div>
    )
}