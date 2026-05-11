import { useState, useEffect } from "react";
import { Flip, toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./todo.css";

export default function Todo() {

  const [todos, setTodos] = useState(() => {
    const data = localStorage.getItem("todo");
    return data ? JSON.parse(data) : [];
  });

  const [formdata, setformdata] = useState({
    Task: "",
    Discription: ""
  });

  useEffect(() => {
    localStorage.setItem("todo", JSON.stringify(todos));
  }, [todos]);

  function handlechange(e) {
    const { name, value } = e.target;
    setformdata({ ...formdata, [name]: value });
  }

  function handlesave(e) {
    e.preventDefault();

    if (!formdata.Task || !formdata.Discription) {
      toast.error("Fill all fields");
      return;
    }
    const newId = todos.length > 0 ? Math.max(...todos.map(t => t.id)) + 1 : 1;
    const newTodo = {
      id: newId,
      Task: formdata.Task,
      Discription: formdata.Discription,
      isComplete: false
    };

    setTodos((prev) => [...prev, newTodo]);

    setformdata({ Task: "", Discription: "" });
    toast.success("Task Added");
  }

  function handledelete(id) {
    setTodos((prev) => prev.filter((item) => item.id !== id));
    toast.success("Deleted");
  }

  function handlecheck(id) {
    setTodos((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, isComplete: !item.isComplete }
          : item
      )
    );
  }

  return (
    <div className="todo">

      <ToastContainer autoClose={2000} transition={Flip} />

      <form onSubmit={handlesave} className="form">
        <label>Task:</label>
        <input
          type="text"
          name="Task"
          value={formdata.Task}
          onChange={handlechange}
        />

        <label>Description:</label>
        <input
          type="text"
          name="Discription"
          value={formdata.Discription}
          onChange={handlechange}
        />

        <button>Add Task</button>
      </form>

      <table className="table">
        <thead>
          <tr>
            <th>Task</th>
            <th>Description</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {todos.length === 0 ? (
            <tr>
              <td colSpan={3}>No Data Found</td>
            </tr>
          ) : (
            todos.map((item) => (
              <tr key={item.id}>
                <td className={item.isComplete ? "done" : ""}>
                  {item.Task}
                </td>

                <td>{item.Discription}</td>

                <td className="actions">

                  <input
                    type="checkbox"
                    checked={item.isComplete}
                    onChange={() => handlecheck(item.id)}
                  />


                  <button
                    type="button"
                    className="btn-danger"
                    onClick={() => handledelete(item.id)}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      fill="white"
                      viewBox="0 0 16 16"
                    >
                      <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z" />
                      <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z" />
                    </svg>
                  </button>

                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

    </div>
  );
}