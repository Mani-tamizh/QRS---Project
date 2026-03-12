import { useState } from "react";
import { ShoppingCart, Check, Star, Package } from "lucide-react";
import { cn } from "../../lib/utils";
import { useCartStore } from "../../store/cart.store";
export interface Product {
  _id: string;
  name: string;
  price: number;
  category?: string;
  image?: string;
  description?: string;
  rating?: number;
  stock?: number;
}

interface ProductCardProps {
  product: Product;
  onViewDetails: (id: string) => void;
  onAddToCart: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onViewDetails, onAddToCart }) => {
  const [added, setAdded] = useState(false);
  const [imgError, setImgError] = useState(false);
const addToCart = useCartStore((state)=>state.addToCart);
  const isOutOfStock = product.stock !== undefined && product.stock === 0;
  const isLowStock = product.stock !== undefined && product.stock > 0 && product.stock < 10;

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <article className="group bg-white border border-gray-200 rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-gray-200/80">
      <div
        className="relative bg-gray-100 h-56 overflow-hidden cursor-pointer"
        onClick={() => onViewDetails(product._id)}
      >
        {product.image && !imgError ? (
          <img
            src={product.image}
            alt={product.name}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
            <Package className="w-12 h-12 text-gray-400" />
          </div>
        )}

        {product.category && (
          <span className="absolute top-3 left-3 bg-black/70 text-white text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full backdrop-blur-sm">
            {product.category}
          </span>
        )}

        {isOutOfStock && (
          <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
            <span className="bg-gray-900 text-white text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-md">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-col gap-2 p-4 flex-1">
        {/* Stars */}
        {product.rating !== undefined && (
          <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                className={cn(
                  "w-3.5 h-3.5",
                  s <= Math.round(product.rating!)
                    ? "fill-amber-400 text-amber-400"
                    : "text-gray-300"
                )}
              />
            ))}
            <span className="text-xs text-gray-500 ml-1.5">{product.rating.toFixed(1)}</span>
          </div>
        )}

        {/* Name */}
        <h2
          onClick={() => onViewDetails(product._id)}
          className="font-bold text-gray-900 text-base leading-snug cursor-pointer hover:text-indigo-600 transition-colors line-clamp-2"
        >
          {product.name}
        </h2>

        {/* Description */}
        {product.description && (
          <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">{product.description}</p>
        )}

        {isLowStock && (
          <span className="text-xs font-semibold text-orange-500">Only {product.stock} left!</span>
        )}

        <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-100">
          <span className="text-xl font-bold text-gray-900 tracking-tight">
            ${Number(product.price).toFixed(2)}
          </span>
          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className={cn(
              "flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 active:scale-95",
              added
                ? "bg-green-600 text-white"
                : isOutOfStock
                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                : "bg-gray-900 text-white hover:bg-gray-700"
            )}
          >
            {added ? (
              <><Check className="w-4 h-4" /> Added!</>
            ) : (
              <><ShoppingCart className="w-4 h-4" /> Add to Cart</>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;