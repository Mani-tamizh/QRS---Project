import { useNavigate } from "@tanstack/react-router";
import {
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowLeft,
  X,
  Truck,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import { toast } from "sonner";
import { useCartStore } from "../../store/cart.store";

const CartPage: React.FC = () => {
  const navigate = useNavigate();

  const cart = useCartStore((s) => s.cart);
  const removeFromCart = useCartStore((s) => s.removeFromCart);
  const increaseQty = useCartStore((s) => s.increaseQty);
  const decreaseQty = useCartStore((s) => s.decreaseQty);
  const clearCart = useCartStore((s) => s.clearCart);
  const totalPrice = useCartStore((s) => s.totalPrice);

  const SHIPPING_THRESHOLD = 100;
  const SHIPPING_COST = 9.99;
  const TAX_RATE = 0.08;

  const subtotal = totalPrice();
  const isFreeShipping = subtotal >= SHIPPING_THRESHOLD;
  const shipping = isFreeShipping ? 0 : SHIPPING_COST;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + shipping + tax;
  const progressToFreeShipping = Math.min(
    (subtotal / SHIPPING_THRESHOLD) * 100,
    100
  );

  const handleRemove = (id: string, name: string) => {
    removeFromCart(id);
    toast.error(`${name} removed from cart`, { duration: 2000 });
  };

  const handleClearCart = () => {
    clearCart();
    toast.error("Cart cleared", { duration: 2000 });
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
        <div className="text-center max-w-sm">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-10 h-10 text-gray-400" />
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Your cart is empty
          </h2>

          <p className="text-gray-500 text-sm mb-8">
            Looks like you haven't added anything yet. Start shopping to fill it
            up!
          </p>

          <button
            onClick={() => navigate({ to: "/" })}
            className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white text-sm font-semibold rounded-xl hover:bg-gray-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Browse Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
              <ShoppingBag className="w-7 h-7" />
              Your Cart
            </h1>

            <p className="text-sm text-gray-500 mt-1">
              {cart.length} item{cart.length !== 1 ? "s" : ""}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate({ to: "/" })}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-600 border border-gray-200 rounded-lg hover:bg-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Continue Shopping
            </button>

            <button
              onClick={handleClearCart}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition-colors"
            >
              <X className="w-4 h-4" />
              Clear Cart
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

          <div className="lg:col-span-2 space-y-3">

            <div className="bg-white border border-gray-200 rounded-2xl p-4 mb-5">
              {isFreeShipping ? (
                <p className="text-sm font-semibold text-green-600 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  You've unlocked free shipping!
                </p>
              ) : (
                <>
                  <p className="text-sm text-gray-600 mb-2 flex items-center gap-2">
                    <Truck className="w-4 h-4 text-gray-500" />
                    Add{" "}
                    <span className="font-semibold text-gray-900">
                      ${(SHIPPING_THRESHOLD - subtotal).toFixed(2)}
                    </span>{" "}
                    more for{" "}
                    <span className="font-semibold text-green-600">
                      Free Shipping
                    </span>
                  </p>

                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-green-500 rounded-full transition-all duration-500"
                      style={{ width: `${progressToFreeShipping}%` }}
                    />
                  </div>
                </>
              )}
            </div>

            {cart.map((item) => (
              <div
                key={item._id}
                className="bg-white border border-gray-200 rounded-2xl p-4 flex gap-4 hover:shadow-sm transition-shadow"
              >
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-gray-100 overflow-hidden flex-shrink-0">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <ShoppingBag className="w-7 h-7 text-gray-300" />
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm sm:text-base font-semibold text-gray-900 truncate">
                      {item.name}
                    </h3>

                    <button
                      onClick={() => handleRemove(item._id, item.name)}
                      className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-sm text-gray-500 mt-0.5">
                    ${Number(item.price).toFixed(2)} each
                  </p>

                  <div className="flex items-center justify-between mt-3">

                    <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                      <button
                        onClick={() => decreaseQty(item._id)}
                        className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-50"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>

                      <span className="w-9 text-center text-sm font-semibold text-gray-900 border-x border-gray-200">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => increaseQty(item._id)}
                        className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-50"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="text-sm font-bold text-gray-900">
                      ${(Number(item.price) * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 sticky top-6">

              <h2 className="text-lg font-bold text-gray-900 mb-5">
                Order Summary
              </h2>

              <div className="space-y-3 text-sm">

                <div className="flex justify-between text-gray-600">
                  <span>
                    Subtotal ({cart.reduce((n, i) => n + i.quantity, 0)} items)
                  </span>

                  <span className="font-medium text-gray-900">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>

                  {isFreeShipping ? (
                    <span className="font-semibold text-green-600 flex items-center gap-1">
                      <CheckCircle className="w-4 h-4" />
                      Free
                    </span>
                  ) : (
                    <span className="font-medium text-gray-900">
                      ${shipping.toFixed(2)}
                    </span>
                  )}
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Tax (8%)</span>

                  <span className="font-medium text-gray-900">
                    ${tax.toFixed(2)}
                  </span>
                </div>

                <div className="border-t border-gray-100 pt-3 flex justify-between">
                  <span className="font-bold text-gray-900 text-base">
                    Total
                  </span>

                  <span className="font-bold text-gray-900 text-base">
                    ${total.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="mt-5">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Coupon code"
                    className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                  />

                  <button className="px-4 py-2 text-sm font-semibold bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                    Apply
                  </button>
                </div>
              </div>

              <button
                onClick={() => toast.info("Checkout coming soon!")}
                className="mt-5 w-full py-3.5 bg-gray-900 text-white text-sm font-bold rounded-xl hover:bg-gray-700 transition-colors flex items-center justify-center gap-2"
              >
                Proceed to Checkout
                <ArrowRight className="w-4 h-4 text-gray-300" />
              </button>

              <p className="text-center text-xs text-gray-400 mt-3">
                Secure checkout · Free returns · SSL encrypted
              </p>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default CartPage;