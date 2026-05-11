import { useState, useEffect } from "react";
import axios from "axios";
import "./inventorymanagement.css";

export default function Inventorymanagement() {

 const url =import.meta.env.VITE_INVENTORY_MANAGEMENT_API
 
  const [formdata, setFormdata] = useState({
    name: "",
    price: "",
    qty: "",
    unit: "kg",
  });

  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);

 
  async function getData() {

    try {

      const res = await axios.get(url);

      setItems(res.data || []);
      

      let bill = 0;
 
      res.data.forEach((item) => {
        bill += Number(item.total);
      });

      setTotal(bill);

    } catch (err) {

      console.log(err);

    }
  }

   useEffect(() => {
    getData();
  }, []);


  function handlechange(e) {

    let { name, value } = e.target;

    setFormdata({
      ...formdata,
      [name]: value,
    });
  }

  async function handleadd(e) {

    e.preventDefault();

    if (
      !formdata.name ||
      !formdata.price ||
      !formdata.qty
    ) {
      alert("Please fill all fields");
      return;
    }

    let amount = 0;

    if (formdata.unit === "kg") {
      amount =
        formdata.qty * formdata.price;
    } else {
      amount =
        (formdata.qty / 1000) *
        formdata.price;
    }

    const newItem = {
      ...formdata,
      total: amount.toFixed(2),
    };

    try {

      const res = await axios.post(
        url,
        newItem
      );

      setItems([...items, res.data]);

      setTotal(total + amount);

      setFormdata({
        name: "",
        price: "",
        qty: "",
        unit: "kg",
      });

    } catch (err) {

      console.log(err);

    }
  }

  async function handledelete(id, itemtotal) {

    try {

      await axios.delete(`${url}/${id}`);

      const updatedItems =
        items.filter(
          (item) => item.id !== id
        );

      setItems(updatedItems);

      setTotal(
        total - Number(itemtotal)
      );

    } catch (err) {

      console.log(err);

    }
  }

  function handlepdf() {

    window.print();
  }

  function handlereset() {

    setItems([]);

    setTotal(0);
  }

  return (

    <div className="inventory-container">

      <h1 className="inventory-title">
        Inventory Management
      </h1>

      <div className="inventory-main">

        <div className="inventory-left">

          <h2>Add Item</h2>

          <form onSubmit={handleadd}>

            <input
              type="text"
              name="name"
              placeholder="Enter Item Name"
              value={formdata.name}
              onChange={handlechange}
            />

            <input
              type="number"
              name="price"
              placeholder="Enter Price"
              value={formdata.price}
              onChange={handlechange}
            />

            <input
              type="number"
              name="qty"
              placeholder="Enter Quantity"
              value={formdata.qty}
              onChange={handlechange}
            />

            <select
              name="unit"
              value={formdata.unit}
              onChange={handlechange}
            >
              <option value="kg">
                KG
              </option>

              <option value="g">
                GR
              </option>
            </select>

            <button type="submit">
              Add Product
            </button>

          </form>

        </div>



        <div className="inventory-center">

          <h2>Products</h2>

          <table>

            <thead>

              <tr>

                <th className="noprint">Delete</th>
                <th className="noprint">Bill</th>
                <th>Item</th>
                <th>Price</th>
                <th>Qty</th>
                <th>Unit</th>
                <th>Total</th>

              </tr>

            </thead>

            <tbody>

              {items.map((item) => (

                <tr key={item.id}>

                  <td className="noprint">
                      
                      
                    <button
                      className="delete-btn"
                      onClick={() =>
                        handledelete(
                          item.id,
                          item.total
                        )
                      }
                    >
                      Delete
                    </button>

                  </td>

                  <td className="noprint">

                    <button
                      className="pdf-btn"
                      onClick={handlepdf}
                    >
                      Invoice
                    </button>

                  </td>

                  <td>{item.name}</td>

                  <td>₹ {item.price}</td>

                  <td>{item.qty}</td>

                  <td>{item.unit}</td>

                  <td>₹ {item.total}</td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        <div className="inventory-right">

          <h2>Bill</h2>

          <div className="inventory-bill">

            ₹ {total.toFixed(2)}

          </div>

          <button onClick={handlereset}>
            Reset
          </button>

        </div>

      </div>

    </div>
  );
}