import { BrowserRouter, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import Layout from "./Layout";
import Todo from "./Todo"
import Maincal from "./calculator";
import Creates from "./Create";
import WeatherApp from "./WeatherApp";
import Dashboard from "./dashboard";
import Form from "./Form";
import Form1 from "./Form1";
import Form2 from "./Form2";
import Inventorymanagement from "./inventorymanagement";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<h2>Select a Task 👈</h2>} />
          <Route path="todo" element={<Todo />} />
          <Route path="calculator" element={<Maincal />} />
          <Route path="create" element={<Creates />} />
          <Route path="WeatherApp" element={<WeatherApp />} />
          <Route path="Dashboard" element={<Dashboard />} />
          <Route path="form" element={<Form />} />
          <Route path="form1" element={<Form1 />} />
          < Route path="inventorymanagement" element={<Inventorymanagement/>} />

        </Route>
      </Routes>
    </BrowserRouter>
  );
}
Route