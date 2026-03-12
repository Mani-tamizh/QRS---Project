import { useEffect, useState } from "react";
import { api } from "../../lib/api";
import { useNavigate, useParams } from "@tanstack/react-router";
import { toast } from "sonner";

function EditProductPage() {
  const { id } = useParams({ from: "/admin/products/$id/edit" });
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    image: "",
  });

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await api.get(`/product/${id}`);

        setForm({
          name: res.data.name,
          price: res.data.price,
          description: res.data.description,
          image: res.data.image,
        });
      } catch {
        toast.error("Failed to load product");
      }
    };

    fetchProduct();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await api.put(`/product/${id}`, form);

      toast.success("Product updated successfully");

      navigate({ to: "/" });
    } catch {
      toast.error("Update failed");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-xl mx-auto p-6 space-y-4 mt-20">

      <input
        placeholder="Product name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        className="border p-2 w-full"
      />

      <input
        placeholder="Price"
        value={form.price}
        onChange={(e) => setForm({ ...form, price: e.target.value })}
        className="border p-2 w-full"
      />

      <input
        placeholder="Image URL"
        value={form.image}
        onChange={(e) => setForm({ ...form, image: e.target.value })}
        className="border p-2 w-full"
      />

      <textarea
        placeholder="Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
        className="border p-2 w-full"
      />

      <button className="bg-blue-600 text-white px-4 py-2 rounded">
        Update Product
      </button>

    </form>
  );
}

export default EditProductPage;