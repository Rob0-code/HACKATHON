
import { useState } from "react";
import "./ToggleButton.css";

export default function ToggleButton({
  item1 = "Design",
  item2 = "Code",
}) {
  const [selected, setSelected] = useState(0);

  return (
    <div className="toggle-container" data-selected={selected}>
      <button
        className={selected === 0 ? "active" : ""}
        onClick={() => setSelected(0)}
      >
        {item1}
      </button>

      <button
        className={selected === 1 ? "active" : ""}
        onClick={() => setSelected(1)}
      >
        {item2}
      </button>
    </div>
  );
}
