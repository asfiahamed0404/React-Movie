
import './App.css'

function App() {
  

  return (
    <>
      <Text display="Hello"/>
      <Text display="Whats up"/>
   
    </>
  )
}

function Text({display}) {
  return(
    <p>{display}</p>
  )
  
}

export default App
