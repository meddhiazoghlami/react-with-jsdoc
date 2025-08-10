// @ts-ignore
import reactLogo from './assets/react.svg'
// @ts-ignore
import viteLogo from '/vite.svg'
import './App.css'
import { Button } from './components/Button'
import { sayName, sum } from './utils/utilities'

function App() {
  let s = sum(1,2)
  const str = sayName("REACT RULES")
  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>React + JSDOC</h1>
      <div className="card">
        <Button label='Click Me' onClick={()=>alert(str)}/>
      </div>
    </>
  )
}

export default App
