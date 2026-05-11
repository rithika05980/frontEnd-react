import React, { useEffect, useState } from 'react'
import { ToastContainer, Flip, toast } from 'react-toastify';
import axios from 'axios';
export default function Create() {
    let url = "https://69e7908268208c1debe9173c.mockapi.io/api"
    const [formdata, setFormdata] = useState({
        name: "",
        email: "",
        age: ""
    })

    const [data, setData] = useState([])

    function handlechange(e) {
        let { name, value } = e.target;
        setFormdata({ ...formdata, [name]: value })

    }
    async function handlesave(e) {
        e.preventDefault()
        if (!formdata.name || !formdata.email || !formdata.age) {
            toast.error("Please fill all the fields")
        }
        else {
            const res = await axios.post(url, formdata)
            console.log(res.data);
            if (res.status === 201) {
                toast.success("Data saved successfully")
                setFormdata({
                    name: "",
                    email: "",
                    age: ""
                })
            }
            else {
                toast.error("Data not saved")
            }

        }


    }

    useEffect(() => {
        axios.get(url).then((res) => {
            console.log(res.data);
            setData(res.data)
        }).catch((err) => {
            console.log(err);
        })
    }, [url])
     async function handledelete(id) {
        try {
            const res = await axios.delete(url + "/" + id)
            if (res.status === 200) {
                axios.get(url).then((res) => {
                    setData(res.data)
                }).catch((err) => {
                    console.log(err);

                })
                toast.success("Data deleted successfully")
            }
            else {
                toast.error("Data not deleted")
            }
        } catch (error) {
            console.log(error);

        }

    }
    return (
        <div className='container' >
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
            <form onSubmit={handlesave}>
                <input type="text" name="name" id="" placeholder='Name...' className='form-control my-2' value={formdata.name} onChange={handlechange} />
                <input type="text" name="email" id="" placeholder='Email' className='form-control my-2' value={formdata.email} onChange={handlechange} />
                <input type="text" name="age" placeholder='Age...' className='form-control my-2' value={formdata.age} onChange={handlechange} />

                <button type='submit' className='btn btn-success'>Save</button>
                <button type='reset' className='btn btn-danger'>Reset</button>
            </form>

            <table className='table table-bordered table-hover border border-primary'>
                <thead>      
                   <tr>
                    <td>S.no</td>
                    <td>Name</td>
                    <td>Email</td>
                    <td>Age</td>
                   </tr>
                </thead>
                <tbody>{
                    data.length === 0 ? (
                        <tr>
                            <td colSpan={4} className='text-center'>No data found</td>
                        </tr>
                    ) : (
                        data.map((item, index) => {
                            return (
                                <tr>
                                    <td>{index + 1}</td>
                                    <td>{item.name}</td>
                                    <td>{item.email}</td>
                                    <td>{item.age}</td>
                                    <td>
                                        <button className='btn btn-danger' onClick={() => handledelete(item.id)}><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-trash" viewBox="0 0 16 16">
                                            <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z" />
                                            <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z" />
                                        </svg></button>
                                        </td>
                                </tr>
                            )
                        })
                    )
                }
                </tbody>

            </table>
        </div>
    )
}