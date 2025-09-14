
import './App.css'

function App() {
 

  return (
    <>
      <h1>Vite + React</h1>
      <Person></Person>
      <Person></Person>
      <Person></Person>
      <Person></Person>
      <Sport></Sport>
      <Student></Student>
      <Student></Student>
      <Student></Student>
      <Actor name="Rabiul Islam" tech="JavaScript"></Actor>
      <Actor name="Razikul Alom" tech="React"></Actor>
      <Actor name="Razzak Hossien" tech="Next.JS"></Actor>
    </>
  )
}

function Person(){
  const age = 17;
  const name = 'Maruf';
  return(
    <p>I am person: {name} {age}</p>
  )
}

function Sport(){
  return(
    <div>
      <h4>FootBall</h4>
      <p>I am playing</p>
    </div>
  )
}

function Student(){
  return(
    <div className='student'>
      <h4>Name: Abdur Rhaman</h4>
      <p>Class: Five</p>
    </div>
  )
}
function Actor(pops){
  return(
    <div className='student'>
        <h3>Developer: {pops.name}</h3>
        <h4>Technology: {pops.tech}</h4>
    </div>
  )
}
export default App
