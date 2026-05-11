import { ToastContainer, Flip, toast } from "react-toastify";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Form1() {
  const url = import.meta.env.VITE_API_URL;
  const navigate = useNavigate();

  const [formdata, setFormdata] = useState({
    name: "",
    email: "",
    age: "",
    phone: ""
  });

  function handlechange(e) {
    let { name, value } = e.target;
    setFormdata({ ...formdata, [name]: value });
  }

  async function handlesave(e) {
    e.preventDefault();

    if (!formdata.name || !formdata.email || !formdata.age || !formdata.phone) {
      toast.error("Please fill all the fields");
      return;
    }

    try {
      const res = await axios.post(url, formdata);

      if (res.status === 201) {
        toast.success("Personal details saved ✅");

       
        localStorage.setItem("userId", res.data.id);

        setFormdata({
          name: "",
          email: "",
          age: "",
          phone: ""
        });

       
        navigate("/form2");
      }
    } catch (err) {
      toast.error("API Error");
      console.log(err);
    }
  }

  return (
    <div className="forms">
      <ToastContainer position="top-right"
                autoClose={2000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
                transition={Flip} />
      <form onSubmit={handlesave} className="inputs text-light">
        <h3>Personal Details</h3>

        <input type="text" name="name" placeholder="Name" className="form-control my-2" value={formdata.name} onChange={handlechange} />
        <input type="email" name="email" placeholder="Email" className="form-control my-2" value={formdata.email} onChange={handlechange} />
        <input type="text" name="age" placeholder="Age" className="form-control my-2" value={formdata.age} onChange={handlechange} />
        <input type="number" name="phone" placeholder="Phone" className="form-control my-2" value={formdata.phone} onChange={handlechange} />

        <button type="submit" className="btn btn-light mt-2">Save & Next</button>
      </form>
    </div>
  );
}