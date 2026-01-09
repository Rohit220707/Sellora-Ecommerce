import React, { useState } from "react";
import axios from "axios";
import assets from "../assets/assets";
import { backendUrl } from "../App";
import { toast } from "react-toastify";

const Add = () => {
  const token = localStorage.getItem("token");

  const [image1, setImage1] = useState(null);
  const [image2, setImage2] = useState(null);
  const [image3, setImage3] = useState(null);
  const [image4, setImage4] = useState(null);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Men");
  const [subCategory, setSubCategory] = useState("Topwear");
  const [bestSeller, setBestSeller] = useState(false);
  const [sizes, setSizes] = useState([]);

  const toggleSize = (size) => {
    setSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

 const onSubmitHandler = async (e) => {
  e.preventDefault();

  try {
    const formData = new FormData();

    formData.append("name", name);
    formData.append("description", description);
    formData.append("price", price);
    formData.append("category", category);
    formData.append("subCategory", subCategory);
    formData.append("bestseller", bestSeller);
    formData.append("sizes", JSON.stringify(sizes));

    if (image1) formData.append("image1", image1);
    if (image2) formData.append("image2", image2);
    if (image3) formData.append("image3", image3);
    if (image4) formData.append("image4", image4);

    // ✅ API CALL (THIS WAS MISSING)
    const response = await axios.post(
      `${backendUrl}/api/product/add`,
      formData,
      {
        headers: {
          token: token,
        },
      }
    );

    // ✅ USE response (NOT res)
    if (response.data.success) {
      toast.success(response.data.message || "Product added");

      setName("");
      setDescription("");
      setPrice("");
      setSizes([]);
      setBestSeller(false);
      setImage1(null);
      setImage2(null);
      setImage3(null);
      setImage4(null);
    } else {
      toast.error(response.data.message);
    }
  } catch (error) {
    console.error(error);
    toast.error(
      error.response?.data?.message || "Product upload failed"
    );
  }
};

  return (
    <form
      onSubmit={onSubmitHandler}
      className="flex flex-col w-full items-start gap-3"
    >
      
      <div>
        <p className="mb-2">Upload Images</p>
        <div className="flex gap-2">
          {[image1, image2, image3, image4].map((img, i) => (
            <label key={i}>
              <img
                className="w-20 cursor-pointer"
                src={img ? URL.createObjectURL(img) : assets.upload_area}
                alt=""
              />
              <input
                type="file"
                hidden
                onChange={(e) =>
                  [setImage1, setImage2, setImage3, setImage4][i](
                    e.target.files[0]
                  )
                }
              />
            </label>
          ))}
        </div>
      </div>

      <input
        className="border px-3 py-2 w-full max-w-[500px]"
        placeholder="Product name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <textarea
        className="border px-3 py-2 w-full max-w-[500px]"
        placeholder="Product description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />

      <div className="flex gap-4">
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>Men</option>
          <option>Women</option>
          <option>Kids</option>
        </select>

        <select
          value={subCategory}
          onChange={(e) => setSubCategory(e.target.value)}
        >
          <option>Topwear</option>
          <option>Bottomwear</option>
          <option>Winterwear</option>
        </select>

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
      </div>

      <div className="flex gap-2">
        {["S", "M", "L", "XL", "XXL"].map((s) => (
          <p
            key={s}
            onClick={() => toggleSize(s)}
            className={`px-3 py-1 cursor-pointer ${
              sizes.includes(s) ? "bg-pink-200" : "bg-slate-200"
            }`}
          >
            {s}
          </p>
        ))}
      </div>

      <label className="flex gap-2">
        <input
          type="checkbox"
          checked={bestSeller}
          onChange={() => setBestSeller((p) => !p)}
        />
        Bestseller
      </label>

      <button className="bg-black text-white px-6 py-2">ADD PRODUCT</button>
    </form>
  );
};

export default Add;
