
import './App.css'
import PersonasList from './components/PersonasList'

function App() {


  return (
    <>
      {/* 
          lista de todas las personas
          lista de las personas asignadas
          crear/actualizar/eliminar una persona
        
      */}
       <div className="App">
        <PersonasList />
      </div>
      
    </>
  )
}

export default App
