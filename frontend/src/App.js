import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [size, setSize] = useState("Small");
  const [packages, setPackages] = useState([]);
  const [capacity, setCapacity] = useState({
    Small: { total: 100, used: 0 },
    Medium: { total: 50, used: 0 },
    Large: { total: 20, used: 0 }
  });

  useEffect(() => {
    const savedPackages = JSON.parse(localStorage.getItem("packages")) || [];
    const savedCapacity = JSON.parse(localStorage.getItem("capacity"));

    if (savedPackages.length > 0) setPackages(savedPackages);
    if (savedCapacity) setCapacity(savedCapacity);
  }, []);

  const saveData = (newPackages, newCapacity) => {
    localStorage.setItem("packages", JSON.stringify(newPackages));
    localStorage.setItem("capacity", JSON.stringify(newCapacity));
  };

  const addPackage = () => {
    if (capacity[size].used >= capacity[size].total) {
      alert("No space available");
      return;
    }

    const newPackage = {
      id: Date.now(),
      size
    };

    const updatedPackages = [...packages, newPackage];

    const updatedCapacity = {
      ...capacity,
      [size]: {
        ...capacity[size],
        used: capacity[size].used + 1
      }
    };

    setPackages(updatedPackages);
    setCapacity(updatedCapacity);
    saveData(updatedPackages, updatedCapacity);
  };

  const removePackage = (id, pkgSize) => {
    const updatedPackages = packages.filter((p) => p.id !== id);

    const updatedCapacity = {
      ...capacity,
      [pkgSize]: {
        ...capacity[pkgSize],
        used: capacity[pkgSize].used - 1
      }
    };

    setPackages(updatedPackages);
    setCapacity(updatedCapacity);
    saveData(updatedPackages, updatedCapacity);
  };

  return (
    <div className="container">
      <h1>📦 Warehouse System</h1>

      <div className="controls">
        <select value={size} onChange={(e) => setSize(e.target.value)}>
          <option>Small</option>
          <option>Medium</option>
          <option>Large</option>
        </select>

        <button onClick={addPackage}>Add Package</button>
      </div>

      <h2>📊 Capacity</h2>
      <div className="cards">
        {Object.keys(capacity).map((key) => (
          <div className="card" key={key}>
            <h3>{key}</h3>
            <p>
              {capacity[key].used} / {capacity[key].total}
            </p>
          </div>
        ))}
      </div>

      <h2>📦 Packages</h2>
      <div className="list">
        {packages.length === 0 && <p>No packages</p>}

        {packages.map((p) => (
          <div className="item" key={p.id}>
            <span>ID: {p.id} | {p.size}</span>
            <button onClick={() => removePackage(p.id, p.size)}>
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;