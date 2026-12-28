export const lessons = [
  {
    id: 1,
    title: "useState basics",
    sentences: [
      "State is data that a component remembers between renders.",
      "const [count, setCount] = useState(0);",
      "The first value is the current state, the second one updates it.",
      "Calling the setter tells React to render the component again.",
      "setCount(prev => prev + 1);",
    ],
  },
  {
    id: 2,
    title: "Props and components",
    sentences: [
      "A component is a function that returns JSX.",
      "Props let a parent component pass data to its child.",
      "function Greeting({ name }) { return <h1>Hello {name}</h1>; }",
      "Props are read only, so a child should never change them.",
      "Component names always start with a capital letter.",
    ],
  },
  {
    id: 3,
    title: "useEffect basics",
    sentences: [
      "An effect runs after React updates the screen.",
      "useEffect(() => { document.title = name; }, [name]);",
      "The dependency array tells React when to run the effect again.",
      "An empty array means the effect runs only after the first render.",
      "Return a cleanup function to remove listeners and timers.",
    ],
  },
];