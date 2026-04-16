import './App.css'
import CountUp from './components/CountUp';
import GetAvatar from './components/GetAvatar';
import NameElement from "./components/NameElement"
import { useCounterContext } from './state/CounterContext'

function App() {
  // console.log(useCounterContext);
  
  const {count} = useCounterContext();

  return (
    <>
      <div>
        <h1>App: {count}</h1>
        <CountUp />
      </div>
      <GetAvatar />
      <NameElement />
    </>
  )
}

export default App
