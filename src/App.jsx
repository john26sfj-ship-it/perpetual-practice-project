import './App.css'
import CountUp from './components/CountUp';
import { useCounterContext } from './state/CounterContext'

function App() {
  // console.log(useCounterContext);
  
  const {count} = useCounterContext();

  return (
    <>
      <h1>App: {count}</h1>
      <CountUp />
    </>
  )
}

export default App
