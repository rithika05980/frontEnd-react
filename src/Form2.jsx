import { ToastContainer, Flip, toast } from "react-toastify";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Form2() {
  const url = import.meta.env.VITE_API_URL;
  const navigate = useNavigate();

 
  const userId = localStorage.getItem("userId");

  const [formdata, setFormdata] = useState({
    sslcmark: "",
    hscmark: "",
    college: "",
    cgpa: ""
  });

  function handlechange(e) {
    let { name, value } = e.target;
    setFormdata({ ...formdata, [name]: value });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!formdata.sslcmark || !formdata.hscmark || !formdata.college || !formdata.cgpa) {
      toast.error("Please fill all fields");
      return;
    }

    try {
  
      const res = await axios.put(`${url}/${userId}`, formdata);

      if (res.status === 200) {
        toast.success("Education details added ✅");

        setFormdata({
          sslcmark: "",
          hscmark: "",
          college: "",
          cgpa: ""
        });

        localStorage.removeItem("userId");
       
      }
    } catch (err) {
      toast.error("API Error");
      console.log(err);
    }
  }

  return (
    <div className="form2">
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

      <form onSubmit={handleSubmit} className="inputs2 text-light">
        <h3>Educational Details</h3>

        <input type="number" name="sslcmark" placeholder="10th Mark" className="form-control my-2" value={formdata.sslcmark} onChange={handlechange} />
        <input type="number" name="hscmark" placeholder="12th Mark" className="form-control my-2" value={formdata.hscmark} onChange={handlechange} />
        <input type="text" name="college" placeholder="College" className="form-control my-2" value={formdata.college} onChange={handlechange} />
        <input type="number" name="cgpa" placeholder="CGPA" className="form-control my-2" value={formdata.cgpa} onChange={handlechange} />

        <button type="submit" className="btn btn-light mt-2">Save</button>
        <button type="button" className="btn btn-light mt-2 ms-2" onClick={() => navigate("/form1")}>
          Back
        </button>
      </form>
    </div>
  );
}