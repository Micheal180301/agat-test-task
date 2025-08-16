import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchShapes = createAsyncThunk("shapes/fetch", async () => {
  const response = await fetch("/shapes.json");
  if (!response.ok) {
    throw new Error("Не удалось загрузить данные shapes.json");
  }
  return await response.json();
});

export interface Shape {
  type: string;
  properties: {
    id: number;
    name: string;
  };
  geometry: {
    type: string;
    coordinates: number[][] | number[][][];
  };
}

interface ShapesState {
  items: Shape[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: ShapesState = {
  items: [],
  status: "idle",
  error: null,
};

const shapesSlice = createSlice({
  name: "shapes",
  initialState,
  reducers: {
    deleteShape: (state, action) => {
      state.items = state.items.filter(
        (shape) => shape.properties.id !== action.payload
      );
    },

    addShape: (state, action) => {
      state.items.push(action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchShapes.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchShapes.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchShapes.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || "Неизвестная ошибка";
      });
  },
});

export const { deleteShape, addShape } = shapesSlice.actions;
export default shapesSlice.reducer;
