import { useCallback, useReducer } from "react";
import { apiDelete, apiGet, apiPost, apiPut } from "../api/api";

const initialState = {
  courses: [],
  loading: false,
  error: ""
};

function courseReducer(state, action) {
  switch (action.type) {
    case "LOADING":
      return { ...state, loading: true, error: "" };

    case "SET_COURSES":
      return { ...state, loading: false, courses: action.payload };

    case "ADD_COURSE":
      return {
        ...state,
        courses: [...state.courses, action.payload]
      };

    case "UPDATE_COURSE":
      return {
        ...state,
        courses: state.courses.map((course) =>
          course.id === action.payload.id ? action.payload : course
        )
      };

    case "DELETE_COURSE":
      return {
        ...state,
        courses: state.courses.filter((course) => course.id !== action.payload)
      };

    case "ERROR":
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
}

export function useCourses() {
  const [state, dispatch] = useReducer(courseReducer, initialState);

  const loadCourses = useCallback(async () => {
    try {
      dispatch({ type: "LOADING" });
      const data = await apiGet("/courses");
      dispatch({ type: "SET_COURSES", payload: data });
    } catch (err) {
      dispatch({ type: "ERROR", payload: err.message });
    }
  }, []);

  const addCourse = useCallback(async (course) => {
    const newCourse = {
      id: crypto.randomUUID(),
      ...course
    };

    const created = await apiPost("/courses", newCourse);
    dispatch({ type: "ADD_COURSE", payload: created });
  }, []);

  const updateCourse = useCallback(async (id, course) => {
    const updated = await apiPut(`/courses/${id}`, course);
    dispatch({ type: "UPDATE_COURSE", payload: updated });
  }, []);

  const deleteCourse = useCallback(async (id) => {
    await apiDelete(`/courses/${id}`);
    dispatch({ type: "DELETE_COURSE", payload: id });
  }, []);

  return {
    ...state,
    loadCourses,
    addCourse,
    updateCourse,
    deleteCourse
  };
}