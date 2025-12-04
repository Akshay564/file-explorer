import useLocalStorage from "../hooks/useLocalStorage";

export default function Count() {
  const [count, setCount] = useLocalStorage<number>("count", 0);

  return (
    <div>
      <button onClick={() => setCount((c: number) => c + 1)}>
        Count: {count}
      </button>
    </div>
  );
}
