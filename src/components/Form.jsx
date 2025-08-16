import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addShape } from "../store/shapesSlice";
import "./Form.css";

const Form = () => {
  const dispatch = useDispatch();
  const lastId = useSelector((state) =>
    state.shapes.items.reduce((max, s) => Math.max(max, s.properties.id), 0)
  );

  const [name, setName] = useState("");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const lat = parseFloat(latitude);
    const lon = parseFloat(longitude);

    if (!name.trim()) {
      setError("Имя обязательно");
      return;
    }
    if (isNaN(lat) || lat < -90 || lat > 90) {
      setError("Широта должна быть числом от -90 до 90");
      return;
    }
    if (isNaN(lon) || lon < -180 || lon > 180) {
      setError("Долгота должна быть числом от -180 до 180");
      return;
    }

    const newShape = {
      type: "Feature",
      properties: {
        id: lastId + 1,
        name,
      },
      geometry: {
        type: "Point",
        coordinates: [lon, lat],
      },
    };

    dispatch(addShape(newShape));
    setName("");
    setLatitude("");
    setLongitude("");
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      {error && <div className="error">{error}</div>}
      <div>
        <label>Имя:</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Например: Дом"
        />
      </div>
      <div>
        <label>Широта (от -90 до 90):</label>
        <input
          type="number"
          step="any"
          value={latitude}
          onChange={(e) => setLatitude(e.target.value)}
          placeholder="55.7558"
        />
      </div>
      <div>
        <label>Долгота (от -180 до 180):</label>
        <input
          type="number"
          step="any"
          value={longitude}
          onChange={(e) => setLongitude(e.target.value)}
          placeholder="37.6176"
        />
      </div>
      <button type="submit">Добавить маркер</button>
    </form>
  );
};

export default Form;
