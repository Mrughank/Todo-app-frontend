
import Appname from './compnonets/Appname'
import AddTodo from './compnonets/AddTodo'

import '../App.css'; // ⬅️ go one level up to access App.css
// import TodoList from './compnonets/TodoList';
// import SignupForm from './compnonets/SignupForm';
// import LoginForm from './compnonets/LoginForm';


function App() {
  

  return (
    <>
      <center>
        <Appname/>
        <AddTodo/>
        {/* <SignupForm/>
        <LoginForm/> */}
         {/* <TodoList /> */}
        
        
      </center>
       
     
    </>
  )
}

export default App
