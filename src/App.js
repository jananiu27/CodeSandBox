import "./styles.css";
import { useEffect, useState, useRef } from "react";

export default function App() {
  const [data, setData] = useState({
    name: "",
    email: "",
    number: "",
  });

  const [undo, setUndo] = useState([]);
  const [redo, setRedo] = useState([]);

  const preRef = useRef({
    name: "",
    email: "",
    number: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setUndo((prevUndo) => [...prevUndo, data]);
    setRedo([]);
    setData((pre) => ({ ...pre, [name]: value }));
  };

  const handleUndo = () => {
    if (undo.length === 0) return;
    const previousData = undo[undo.length - 1];
    setUndo((prevUndo) => prevUndo.slice(0, -1));
    setRedo((prevRedo) => [...prevRedo, data]);
    setData(previousData);
  };
  const handleRedo = () => {
    if (redo.length === 0) return;

    const nextData = redo[redo.length - 1];
    setRedo((prevRedo) => prevRedo.slice(0, -1));
    setUndo((prevUndo) => [...prevUndo, data]);
    setData(nextData);
  };
  // useEffect(() => {
  //   preRef.current = data;
  // }, [data]);
  // const previous = preRef.current;

  return (
    <div className="App">
      <input
        type="text"
        name="name"
        value={data.name}
        onChange={handleChange}
        placeholder="Name"
      />{" "}
      <br />
      <br />
      <input
        type="text"
        name="email"
        value={data.email}
        onChange={handleChange}
        placeholder="Email"
      />
      <br />
      <br />
      <input
        type="text"
        name="number"
        value={data.number}
        onChange={handleChange}
        placeholder="Number"
      />
      <br />
      <br />
      <button onClick={handleUndo}>Undo</button>
      <button onClick={handleRedo}>Redo</button>
    </div>
  );
}
