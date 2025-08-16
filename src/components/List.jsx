import { useSelector, useDispatch } from "react-redux";
import { deleteShape } from "../store/shapesSlice";
import "./List.css";

const List = () => {
  const dispatch = useDispatch();
  const shapes = useSelector((state) => state.shapes.items);

  return (
    <ul className="list">
      {shapes.map((shape) => (
        <li key={shape.properties.id} className="list-item">
          <span>{shape.properties.name}</span>
          <button
            onClick={() => dispatch(deleteShape(shape.properties.id))}
            className="delete-btn"
          >
            ×
          </button>
        </li>
      ))}
    </ul>
  );
};

export default List;
