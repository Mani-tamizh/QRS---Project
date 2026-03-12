import { useState } from "react";
import { api } from "../../lib/api";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";

function AddProductPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    image: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await api.post("/product", form);

      toast.success("Product created successfully");

      navigate({ to: "/" });
    } catch {
      toast.error("Failed to create product");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-xl mx-auto p-6 space-y-4 mt-20">

      <input
        name="name"
        placeholder="Product name"
        value={form.name}
        onChange={handleChange}
        className="border p-2 w-full"
      />

      <input
        name="price"
        placeholder="Price"
        value={form.price}
        onChange={handleChange}
        className="border p-2 w-full"
      />

      <input
        name="image"
        placeholder="Image URL"
        value={form.image}
        onChange={handleChange}
        className="border p-2 w-full"
      />

      <input
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
        className="border p-2 w-full"
      />

      <button className="bg-black text-white px-4 py-2 rounded">
        Create Product
      </button>

    </form>
  );
}

export default AddProductPage;