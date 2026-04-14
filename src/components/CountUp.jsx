import { useCounterContext } from "../state/CounterContext";

export default function CountUp(){
    const {handler} = useCounterContext();

    const countUp1 = () => {
        handler(prevCount => prevCount + 1);
    }

    return (
        <button onClick={countUp1}>countUp</button>
    )
}