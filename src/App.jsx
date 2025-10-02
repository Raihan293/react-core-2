

import Counter from './counter'
import Batsman from './Batsman'
import './App.css'
import Users from './Users'
import Friends from './friends'


function App() {

    function handleClick(){
      alert('I am clicked')
    }
    const handleClick3 =() =>{
      alert('Clicked 3')
    }

    const fetchUsers = fetch('https://jsonplaceholder.typicode.com/users')
    .then(res => res.json())

    const friendsFetch = async() => {
        const res = await fetch('https://jsonplaceholder.typicode.com/users');
        return res.json();
    }
    const friendsData = friendsFetch();

  return (
    <>
      <h1>Vite + React</h1>

      <Suspense fallback={<h3>Loading....</h3>}>
        <Users fetchUsers={fetchUsers}></Users>
      </Suspense>
      
      <Suspense fallback = {<h3>Friends are coming...... </h3>}>
        <Friends friendsData = {friendsData}></Friends>
      </Suspense>

      <Batsman></Batsman>
      <Counter></Counter>

      {/* <button onclick="handleClick()">Click me</button> */}
      <button onClick={handleClick}>Click me </button>

      <button onClick={function handleClick2(){
        alert('Clicked 2')
      }}>click me 2</button>

      <button onClick={handleClick3}>Click me 3</button>

      <button onClick={()=> alert('Clicked 4')}>Click me 4</button>
    </> 

      
  )
}

export default App
