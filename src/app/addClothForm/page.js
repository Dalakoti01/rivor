'use client';

import { useState } from 'react';

const AddClothForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    originalPrice: '',
    discountedPrice: '',
    rating: '',
    stock: '',
    sizes: '',
    category: 'male',
  });
  const [image, setImage] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const body = new FormData();

    Object.entries(formData).forEach(([key, value]) => {
      body.append(key, value);
    });

    if (image) body.append('image', image);

    const res = await fetch('/api/cloth/add', {
      method: 'POST',
      body,
    });

    const data = await res.json();
    if (res.ok) {
      alert('Product added!');
      console.log(data.cloth);
    } else {
      alert(data.error || 'Failed to add');
    }
  };

  const inputClass =
    'w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition';

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 p-6 max-w-lg mx-auto bg-white shadow-lg rounded-xl"
    >
      <h2 className="text-2xl font-semibold text-gray-800 text-center">Add New Product</h2>

      <input
        type="text"
        name="name"
        placeholder="Name"
        required
        onChange={handleChange}
        className={inputClass}
      />

      <textarea
        name="description"
        placeholder="Description"
        onChange={handleChange}
        rows={3}
        className={inputClass}
      ></textarea>

      <input
        type="number"
        name="originalPrice"
        placeholder="Original Price"
        onChange={handleChange}
        className={inputClass}
      />

      <input
        type="number"
        name="discountedPrice"
        placeholder="Discounted Price"
        onChange={handleChange}
        className={inputClass}
      />

      

      <input
        type="number"
        name="rating"
        placeholder="Rating (0-5)"
        onChange={handleChange}
        className={inputClass}
        min="0"
        max="5"
        step="0.1"
      />

      <input
        type="number"
        name="stock"
        placeholder="Stock"
        onChange={handleChange}
        className={inputClass}
      />

      <input
        type="text"
        name="sizes"
        placeholder="Sizes (comma separated)"
        onChange={handleChange}
        className={inputClass}
      />

      <select
        name="category"
        onChange={handleChange}
        className={inputClass}
      >
        <option value="male">Male</option>
        <option value="female">Female</option>
      </select>

      <input
        type="file"
        name="image"
        accept="image/*"
        required
        onChange={(e) => setImage(e.target.files[0])}
        className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 
        file:rounded-lg file:border-0 file:text-sm file:font-semibold
        file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
      />

      <button
        type="submit"
        className="w-full bg-blue-600 text-white font-medium px-4 py-2 rounded-lg shadow hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
      >
        Add Product
      </button>
    </form>
  );
};

export default AddClothForm;
