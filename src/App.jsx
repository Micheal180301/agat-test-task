import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchShapes } from "./store/shapesSlice";
import Map from "./components/map";
import List from "./components/List";
import Form from "./components/Form";
import "./style.css";

function App() {
  const dispatch = useDispatch();
  const { status, error } = useSelector((state) => state.shapes);

  useEffect(() => {
    dispatch(fetchShapes());
  }, [dispatch]);

  if (status === "loading") return <div>Загрузка данных...</div>;
  if (status === "failed") return <div>Ошибка: {error}</div>;

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "sans-serif" }}>
      <div
        style={{
          width: "300px",
          padding: "20px",
          borderRight: "1px solid #ddd",
          overflowY: "auto",
        }}
      >
        <h2>Объекты на карте</h2>
        <List />
        <div style={{ marginTop: "40px" }}>
          <h3>Добавить маркер</h3>
          <Form />
        </div>
      </div>
      <div style={{ flex: 1 }}>
        <Map />
      </div>
    </div>
  );
}

export default App;
