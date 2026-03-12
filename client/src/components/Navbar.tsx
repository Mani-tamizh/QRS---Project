import React, { useState, useEffect } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Button } from "./ui/button";
import { useAuthStore } from "../store/auth.store";
import { useCartStore } from "../store/cart.store";
import {
  ShoppingCart,
  LayoutDashboard,
  LogOut,
  PlusCircle,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@radix-ui/react-dropdown-menu";
import { Avatar, AvatarFallback } from "./ui/avatar";

const Navbar: React.FC = () => {
  const { isAuthenticated, logout, user } = useAuthStore();
  const cart = useCartStore((state) => state.cart);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const [scrolled, setScrolled] = useState(false);
  const routerState = useRouterState();
  const isHome = routerState.location.pathname === "/";

  const isAdmin = user?.role === "admin";

  useEffect(() => {
    if (!isHome) {
      setScrolled(true);
      return;
    }

    const onScroll = () => setScrolled(window.scrollY > 40);

    onScroll();

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  const navBg = scrolled
    ? "bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm"
    : isHome
    ? "bg-transparent border-b border-white/10"
    : "bg-white border-b border-gray-100";

  const textColor = scrolled || !isHome ? "text-gray-900" : "text-white";
  const subTextColor = scrolled || !isHome ? "text-gray-500" : "text-white/70";
  const logoColor = scrolled || !isHome ? "bg-gray-900" : "bg-white";
  const logoTextColor = scrolled || !isHome ? "text-white" : "text-gray-900";

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n: string) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "ME";

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          <Link to="/" className="flex items-center gap-2.5 group">
            <div
              className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-300 ${logoColor}`}
            >
              <span
                className={`text-xs font-black transition-colors duration-300 ${logoTextColor}`}
                style={{ fontFamily: "Georgia, serif" }}
              >
                B
              </span>
            </div>

            <span
              className={`font-black text-xl tracking-tight transition-colors duration-300 ${textColor}`}
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Bliss
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-7">
            <Link
              to="/"
              className={`text-sm font-medium opacity-80 hover:opacity-100 ${textColor}`}
            >
              Shop
            </Link>

            <Link
              to="/"
              className={`text-sm font-medium opacity-80 hover:opacity-100 ${textColor}`}
            >
              Deals
            </Link>

            <Link
              to="/"
              className={`text-sm font-medium opacity-80 hover:opacity-100 ${textColor}`}
            >
              New Arrivals
            </Link>

            {isAdmin && (
              <Link
                to="/admin/products/create"
                className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
              >
                Create Product
              </Link>
            )}
          </div>

          <div className="flex items-center gap-3">

            {isAuthenticated && user?.name && (
              <span className={`hidden lg:block text-sm ${subTextColor}`}>
                Hi{" "}
                <span className={`font-semibold ${textColor}`}>
                  {user.name.split(" ")[0]}
                </span>
              </span>
            )}

            <Link
              to="/cart"
              className={`relative flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-200
              ${
                scrolled || !isHome
                  ? "hover:bg-gray-100 text-gray-700"
                  : "hover:bg-white/15 text-white"
              }`}
            >
              <ShoppingCart className="w-5 h-5" />

              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-rose-500 text-white text-[10px] font-bold min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Link>

            {!isAuthenticated ? (
              <div className="flex items-center gap-2">

                <Link to="/auth/login">
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`text-sm font-semibold ${
                      scrolled || !isHome
                        ? "text-gray-700 hover:bg-gray-100"
                        : "text-white hover:bg-white/10"
                    }`}
                  >
                    Login
                  </Button>
                </Link>

                <Link to="/auth/register">
                  <Button
                    size="sm"
                    className={`text-sm font-semibold ${
                      scrolled || !isHome
                        ? "bg-gray-900 text-white hover:bg-gray-700"
                        : "bg-white text-gray-900 hover:bg-gray-100"
                    }`}
                  >
                    Register
                  </Button>
                </Link>

              </div>
            ) : (
              <DropdownMenu>

                <DropdownMenuTrigger asChild>
                  <Avatar
                    className={`cursor-pointer w-9 h-9 ring-2 ring-offset-2 hover:scale-105 ${
                      scrolled || !isHome
                        ? "ring-gray-200 ring-offset-white"
                        : "ring-white/30 ring-offset-transparent"
                    }`}
                  >
                    <AvatarFallback
                      className={`text-xs font-bold ${
                        scrolled || !isHome
                          ? "bg-gray-900 text-white"
                          : "bg-white text-gray-900"
                      }`}
                    >
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>

                <DropdownMenuContent
                  align="end"
                  className="mt-2 w-48 bg-white border border-gray-100 rounded-xl shadow-xl p-1.5 z-50"
                >

                  {user?.name && (
                    <div className="px-3 py-2 border-b border-gray-100">
                      <p className="text-xs font-bold text-gray-900 truncate">
                        {user.name}
                      </p>

                      {user?.email && (
                        <p className="text-xs text-gray-400 truncate">
                          {user.email}
                        </p>
                      )}
                    </div>
                  )}

                  <DropdownMenuItem asChild>
                    <Link
                      to="/"
                      className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg"
                    >
                      <LayoutDashboard className="w-4 h-4 text-gray-400" />
                      Dashboard
                    </Link>
                  </DropdownMenuItem>

                  <DropdownMenuItem asChild>
                    <Link
                      to="/cart"
                      className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg"
                    >
                      <ShoppingCart className="w-4 h-4 text-gray-400" />
                      My Cart
                    </Link>
                  </DropdownMenuItem>

                  {isAdmin && (
                    <DropdownMenuItem asChild>
                      <Link
                        to="/admin/products/create"
                        className="flex items-center gap-2 px-3 py-2 text-sm text-indigo-600 hover:bg-indigo-50 rounded-lg"
                      >
                        <PlusCircle className="w-4 h-4" />
                        Create Product
                      </Link>
                    </DropdownMenuItem>
                  )}

                  <div className="border-t border-gray-100 my-1"></div>

                  <DropdownMenuItem
                    onClick={logout}
                    className="flex items-center gap-2 px-3 py-2 text-sm text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </DropdownMenuItem>

                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;