import { useState, useEffect } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  ShoppingCart,
  Check,
  Star,
  Package,
  Minus,
  Plus,
  Zap,
  AlertCircle,
} from "lucide-react";
import { toast } from "sonner";
import { api } from "../../lib/api";
import { cn } from "../../lib/utils";
import type { Product } from "../../features/product/ProductCard";
import { useCartStore } from "../../store/cart.store";
import { useUserStore } from "../../store/user.store";
type Tab = "description" | "details";

export const Route = createFileRoute("/products/$id")({
  component: ProductDetailPage,
});

function ProductDetailPage() {
  const { id } = Route.useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>("description");
  const user = useUserStore((state) => state.user);
const isAdmin = user?.role === "admin";

const addToCart = useCartStore((state)=>state.addToCart)
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/product/${id}`);
        setProduct(res.data);
      } catch {
        setError("Product not found.");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchProduct();
  }, [id]);

  const isOutOfStock = product?.stock !== undefined && product.stock === 0;

  const maxQty = product?.stock ?? 99;

  const handleAddToCart = () => {
    if (!product || isOutOfStock) return;

    setAdded(true);

    addToCart(product)
    toast.success(`${product.name} added to cart!`, {
      description: `${quantity} × $${Number(product.price).toFixed(2)}`,
      duration: 2500,
    });

    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-gray-200 border-t-gray-900 rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-4">
        <AlertCircle className="w-12 h-12 text-red-400" />
        <p className="text-gray-700 font-medium">
          {error ?? "Product not found."}
        </p>

        <button
          onClick={() => navigate({ to: "/" })}
          className="px-5 py-2.5 bg-gray-900 text-white rounded-lg text-sm font-semibold hover:bg-gray-700 transition-colors"
        >
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 mt-20">

      <main className="max-w-6xl mx-auto px-4 py-10">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          <div className="bg-gray-100 rounded-2xl overflow-hidden aspect-square flex items-center justify-center">
            {product.image && !imgError ? (
              <img
                src={product.image}
                alt={product.name}
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex flex-col items-center gap-3 text-gray-400">
                <Package className="w-16 h-16" />
                <span className="text-sm">No image available</span>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-5">

            <h1 className="text-3xl font-bold text-gray-900">
              {product.name}
            </h1>

            {product.rating !== undefined && (
              <div className="flex items-center gap-2">
                {[1,2,3,4,5].map((s)=>(
                  <Star
                    key={s}
                    className={cn(
                      "w-5 h-5",
                      s <= Math.round(product.rating!)
                        ? "fill-amber-400 text-amber-400"
                        : "text-gray-300"
                    )}
                  />
                ))}
                <span className="text-sm text-gray-500">
                  {product.rating.toFixed(1)} / 5.0
                </span>
              </div>
            )}

            <span className="text-4xl font-bold">
              ${Number(product.price).toFixed(2)}
            </span>

            {isAdmin && (
  <button
    onClick={() =>
      navigate({
        to: "/admin/products/$id/edit",
        params: { id: product._id },
      })
    }
    className="w-fit px-4 py-2 rounded-lg border border-indigo-600 text-indigo-600 font-semibold hover:bg-indigo-600 hover:text-white transition"
  >
    Edit Product
  </button>
)}

            {!isOutOfStock && (
              <div className="flex items-center border rounded-lg w-fit">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center"
                >
                  <Minus size={16} />
                </button>

                <span className="w-12 text-center font-bold">
                  {quantity}
                </span>

                <button
                  onClick={() => setQuantity((q) => Math.min(maxQty, q + 1))}
                  className="w-10 h-10 flex items-center justify-center"
                >
                  <Plus size={16} />
                </button>
              </div>
            )}

            <div className="flex gap-3">

              <button
                onClick={handleAddToCart}
                disabled={isOutOfStock}
                className={cn(
                  "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold",
                  added
                    ? "bg-green-600 text-white"
                    : "bg-gray-900 text-white hover:bg-gray-700"
                )}
              >
                {added ? (
                  <>
                    <Check size={18} /> Added
                  </>
                ) : (
                  <>
                    <ShoppingCart size={18} /> Add to Cart
                  </>
                )}
              </button>

              {!isOutOfStock && (
                <button className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-gray-900 font-semibold hover:bg-gray-900 hover:text-white">
                  <Zap size={18} />
                  Buy Now
                </button>
              )}
            </div>

            <div className="mt-6">
              <div className="flex border-b gap-6">
                {(["description","details"] as Tab[]).map((tab)=>(
                  <button
                    key={tab}
                    onClick={()=>setActiveTab(tab)}
                    className={cn(
                      "pb-2 text-sm font-semibold capitalize",
                      activeTab === tab
                        ? "border-b-2 border-gray-900"
                        : "text-gray-400"
                    )}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="pt-4 text-sm text-gray-600">
                {activeTab === "description" && (
                  <p>{product.description || "No description available."}</p>
                )}

                {activeTab === "details" && (
                  <p>Product ID: {product._id}</p>
                )}
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}