
import Satyam from "./satyam"

function App() {
  const name = "Satyam Pandey"
  return (
    <>
    <Satyam />
    <h1>{name}</h1>  // using curly braces to insert a variable in JSX and it is called evaluated expression
    </>
  )
    // we cannot return more than one tag in a component
    // so we use a single tag to wrap all the elements
  // <div> or simply <></> can be used as a wrapper and is called a fragment

  
}

export default App
