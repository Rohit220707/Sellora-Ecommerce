import React, { useContext, useState, useEffect } from "react";
import { assets } from "../assets/assets";
import CartTotal from "../components/CartTotal";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";
import { toast } from "react-toastify";
import axios from "axios";

const PlaceOrder = () => {
  const [method, setMethod] = useState("cod");
  const {
    navigate,
    backendUrl,
    token,
    cartItems,
    setCartItems,
    getCartAmount,
    delivery_fee,
    products,
  } = useContext(ShopContext);

  const [formdata, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: "",
  });

  const onChangeHAndler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setFormData((data) => ({ ...data, [name]: value }));
  };

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    try {
      let orderItems = [];

      for (const items in cartItems) {
        for (const item in cartItems[items]) {
          if (cartItems[items][item] > 0) {
            const itemInfo = structuredClone(
              products.find((product) => product._id === items)
            );

            if (itemInfo) {
              itemInfo.size = item;
              itemInfo.quantity = cartItems[items][item];
              orderItems.push(itemInfo);
            }
          }
        }
      }

      let orderData = {
        address: formdata,
        items: orderItems,
        amount: getCartAmount() + delivery_fee,
      };

      switch (method) {
        case "cod":
          const response = await axios.post(
            backendUrl + "/api/order/place",
            orderData,
            { headers: { token } }
          );
          if (response.data.success) {
            setCartItems({});
            navigate("/orders");
          } else {
            toast.error(response.data.message);
          }
          break;

        default:
          break;
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  return (
    <form
      onSubmit={onSubmitHandler}
      className="flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh] border-t"
    >
      {/* LEFT SIDE */}
      <div className="flex flex-col gap-4 w-full sm:max-w-[480px]">
        <div className="text-xl sm:text-2xl my-3">
          <Title text1={"DELIVERY"} text2={"INFORMATION"} />
        </div>

        <div className="flex gap-3">
          <input
            onChange={onChangeHAndler}
            name="firstName"
            value={formdata.firstName}
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
            type="text"
            placeholder="First name"
          />
          <input
            onChange={onChangeHAndler}
            name="lastName"
            value={formdata.lastName}
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
            type="text"
            placeholder="Last name"
          />
        </div>

        <input
          onChange={onChangeHAndler}
          name="email"
          value={formdata.email}
          className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
          type="email"
          placeholder="Email Address"
        />
        <input
          onChange={onChangeHAndler}
          name="street"
          value={formdata.street}
          className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
          type="text"
          placeholder="Street"
        />
        <input
          onChange={onChangeHAndler}
          name="city"
          value={formdata.city}
          className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
          type="text"
          placeholder="City"
        />
        <input
          onChange={onChangeHAndler}
          name="state"
          value={formdata.state}
          className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
          type="text"
          placeholder="State"
        />
        <input
          onChange={onChangeHAndler}
          name="zipcode"
          value={formdata.zipcode}
          className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
          type="number"
          placeholder="Zipcode"
        />
        <input
          onChange={onChangeHAndler}
          name="country"
          value={formdata.country}
          className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
          type="text"
          placeholder="Country"
        />
        <input
          onChange={onChangeHAndler}
          name="phone"
          value={formdata.phone}
          className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
          type="number"
          placeholder="Phone"
        />
      </div>

      {/* RIGHT SIDE */}
      <div className="mt-8 w-full sm:max-w-[400px]">
        <CartTotal />

        <div className="mt-12">
          <Title text1={"PAYMENT"} text2={"METHOD"} />

          <div className="flex flex-col lg:flex-row gap-4 mt-4">
            {/* STRIPE */}
            <div
              onClick={() => setMethod("stripe")}
              className={`flex items-center gap-4 border rounded px-4 py-3 cursor-pointer transition
      ${
        method === "stripe" ? "border-green-500 bg-green-50" : "border-gray-300"
      }`}
            >
              <span
                className={`w-4 h-4 rounded-full border flex items-center justify-center
        ${method === "stripe" ? "border-green-500" : "border-gray-400"}`}
              >
                {method === "stripe" && (
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                )}
              </span>

              <img src={assets.stripe_logo} className="h-5" alt="Stripe" />
            </div>

            {/* RAZORPAY */}
            <div
              onClick={() => setMethod("razorpay")}
              className={`flex items-center gap-4 border rounded px-4 py-3 cursor-pointer transition
      ${
        method === "razorpay"
          ? "border-green-500 bg-green-50"
          : "border-gray-300"
      }`}
            >
              <span
                className={`w-4 h-4 rounded-full border flex items-center justify-center
        ${method === "razorpay" ? "border-green-500" : "border-gray-400"}`}
              >
                {method === "razorpay" && (
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                )}
              </span>

              <img src={assets.razorpay_logo} className="h-5" alt="Razorpay" />
            </div>

            {/* CASH ON DELIVERY */}
            <div
              onClick={() => setMethod("cod")}
              className={`flex items-center gap-4 border rounded px-4 py-3 cursor-pointer transition
      ${method === "cod" ? "border-green-500 bg-green-50" : "border-gray-300"}`}
            >
              <span
                className={`w-4 h-4 rounded-full border flex items-center justify-center
        ${method === "cod" ? "border-green-500" : "border-gray-400"}`}
              >
                {method === "cod" && (
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                )}
              </span>

              <p className="text-gray-700 text-sm font-medium">
                CASH ON DELIVERY
              </p>
            </div>
          </div>
        </div>

        <div className="w-full text-end mt-8">
          <button
            type="submit"
            className="bg-black text-white px-16 py-3 text-sm"
          >
            PLACE ORDER
          </button>
        </div>
      </div>
    </form>
  );
};

export default PlaceOrder;
