import axios from 'axios';
import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import Loader from './Loader';
import Footer from './Footer';

const Makepayment = () => {

    // destracture the details passed from the Getproducts componenet
    // The useLocation hook allows us to get/destracture the properties passed from the previous component.
    const {product} = useLocation().state || {}

    const navigate = useNavigate()

    const image_url = "https://linetmawia.alwaysdata.net/static/images/";

    // console.log("The details passed from getproducts are: ",product)
    // 5.  Interact with your endpoint for fetching the products

    const [number, setNumber ] = useState("");
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");

const handlesubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");
    setError("");

    try {
        const formdata = new FormData();

        // FIX 1: correct phone value
        formdata.append("phone", number);
        formdata.append("amount", product.product_cost);

        const response = await axios.post(
            "https://linetmawia.alwaysdata.net/api/mpesa_payment",
            formdata
        );

        setLoading(false);

        // FIX 2: check backend response properly
        if (response.data && response.data.ResponseCode === "0") {
            setSuccess("STK Push sent! Please check your phone and enter PIN.");
        } else {
            setError(response.data.message || "Payment request failed.");
        }

    } catch (error) {
        setLoading(false);
        setError("Network or server error: " + error.message);
    }
};

  return (
    <div className='row justify-content-center'>
        {/* <button classNmae '> Back to product </button> */}

        <h1  className="text-success">Make Payment - Lipa na M-pesa</h1>

        <div className="col-md-6 card shadow p-4">
            <img src= {image_url + product.product_photo} alt="Product name" className='product_img' />

            <div className="card-body">
                <h2 className="text-info"> {product.product_name} </h2> 

                <p className="text-dark"> {product.product_description}  </p>

                <h3 className="text-warning">KES {product.product_cost} </h3> <br />

                
                <form onSubmit={handlesubmit}>
                    {/* bind the loading hook */}
                    {loading && <Loader />}

                    <h3 className="text-success"> {success} </h3>
                     <h4 className="text-danger">{error} </h4>

                  <input type="number"
                  placeholder='Enter the phone number 254XXXXXXXX '
                  className='form-control'
                  required
                  value={number}
                  onChange={(e) => setNumber(e.target.value)} /> <br /> 

                {number}

                  <input type="submit"
                  value='Make Payment'
                  className='btn btn-success'
                  required /> 
                </form>
            </div>
        </div>
<Footer/>
    </div>
  )
}

export default Makepayment;
