import { useState, useEffect } from "react";
import { useNavigate } from "@tanstack/react-router";
import {
  Search,
  SlidersHorizontal,
  X,
  ChevronDown,
  ArrowRight,
  Zap,
  Shield,
  RefreshCw,
  ShoppingBag,
  Cpu,
  Shirt,
  BookOpen,
  Armchair,
  Dumbbell,
  Sparkles,
  Apple,
  Puzzle,
  Tag,
  Frown,
  PackageSearch,
} from "lucide-react";
import { toast } from "sonner";
import { api } from "../../lib/api";
import ProductCard from "./ProductCard";
import type { Product } from "./ProductCard";
import { useCartStore } from "../../store/cart.store";

type SortOption = "default" | "price-asc" | "price-desc" | "name-asc" | "rating";

const SORT_LABELS: Record<SortOption, string> = {
  default: "Default",
  "price-asc": "Price: Low to High",
  "price-desc": "Price: High to Low",
  "name-asc": "Name: A–Z",
  rating: "Top Rated",
};

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  electronics: <Cpu className="w-3.5 h-3.5" />,
  clothing: <Shirt className="w-3.5 h-3.5" />,
  books: <BookOpen className="w-3.5 h-3.5" />,
  furniture: <Armchair className="w-3.5 h-3.5" />,
  sports: <Dumbbell className="w-3.5 h-3.5" />,
  beauty: <Sparkles className="w-3.5 h-3.5" />,
  food: <Apple className="w-3.5 h-3.5" />,
  toys: <Puzzle className="w-3.5 h-3.5" />,
  all: <ShoppingBag className="w-3.5 h-3.5" />,
};

// ─── SKELETON ────────────────────────────────────────────────────────────────
const SkeletonCard = () => (
  <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden animate-pulse">
    <div className="h-52 bg-gray-100" />
    <div className="p-4 space-y-3">
      <div className="h-3 bg-gray-100 rounded-full w-1/4" />
      <div className="h-5 bg-gray-100 rounded-full w-3/4" />
      <div className="h-3 bg-gray-100 rounded-full w-full" />
      <div className="flex justify-between items-center pt-2">
        <div className="h-6 bg-gray-100 rounded-full w-16" />
        <div className="h-9 bg-gray-100 rounded-xl w-28" />
      </div>
    </div>
  </div>
);

// ─── HERO ────────────────────────────────────────────────────────────────────
const Hero = ({ onShopNow }: { onShopNow: () => void }) => (
  <section className="relative overflow-hidden bg-gray-950 pt-16">
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-indigo-600/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] bg-violet-600/15 rounded-full blur-3xl" />
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='5' cy='5' r='1.5' fill='white'/%3E%3Ccircle cx='25' cy='5' r='1.5' fill='white'/%3E%3Ccircle cx='5' cy='25' r='1.5' fill='white'/%3E%3Ccircle cx='25' cy='25' r='1.5' fill='white'/%3E%3C/svg%3E")`,
        }}
      />
    </div>

    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-6">
          <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
          <span className="text-white/80 text-xs font-semibold tracking-widest uppercase">
            New Arrivals This Week
          </span>
        </div>

        <h1
          className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.05] tracking-tight mb-6"
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
        >
          Everything
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">
            You Need,
          </span>
          <br />
          Delivered.
        </h1>

        <p className="text-white/60 text-lg leading-relaxed mb-10 max-w-xl">
          Thousands of curated products across every category. Free shipping,
          easy returns, and prices you'll love.
        </p>

        <div className="flex flex-wrap gap-4">
          <button
            onClick={onShopNow}
            className="flex items-center gap-2 bg-white text-gray-900 hover:bg-gray-100 px-7 py-3.5 rounded-xl font-bold text-sm transition-all hover:scale-105 shadow-lg"
          >
            Shop Now <ArrowRight className="w-4 h-4" />
          </button>
          <button className="flex items-center gap-2 border border-white/25 text-white hover:bg-white/10 px-7 py-3.5 rounded-xl font-semibold text-sm transition-all">
            Browse Deals
          </button>
        </div>

        <div className="flex flex-wrap gap-6 mt-14 pt-10 border-t border-white/10">
          {[["10k+", "Products"], ["4.9★", "Avg Rating"], ["Free", "Shipping over $50"], ["30-day", "Returns"]].map(([value, label]) => (
            <div key={label}>
              <div className="text-2xl font-black text-white">{value}</div>
              <div className="text-white/50 text-xs mt-0.5">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Wave */}
    <div className="relative h-12 bg-gray-50">
      <svg className="absolute -top-px left-0 w-full" viewBox="0 0 1440 48" preserveAspectRatio="none">
        <path d="M0,48 L0,24 C360,48 720,0 1080,24 C1260,36 1380,30 1440,24 L1440,48 Z" fill="#f9fafb" />
      </svg>
    </div>
  </section>
);

// ─── PERKS BAR ───────────────────────────────────────────────────────────────
const PerksBar = () => (
  <section className="bg-gray-50 pb-6 border-b border-gray-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { icon: <Zap className="w-5 h-5" />, title: "Fast Delivery", sub: "Ships within 24 hours", color: "text-amber-500", bg: "bg-amber-50" },
          { icon: <Shield className="w-5 h-5" />, title: "Secure Payments", sub: "256-bit SSL encryption", color: "text-emerald-600", bg: "bg-emerald-50" },
          { icon: <RefreshCw className="w-5 h-5" />, title: "Easy Returns", sub: "30-day no-questions return", color: "text-indigo-600", bg: "bg-indigo-50" },
        ].map(({ icon, title, sub, color, bg }) => (
          <div key={title} className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100">
            <div className={`${bg} ${color} p-2.5 rounded-lg`}>{icon}</div>
            <div>
              <div className="text-sm font-bold text-gray-900">{title}</div>
              <div className="text-xs text-gray-500 mt-0.5">{sub}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ─── CATEGORY PILLS ──────────────────────────────────────────────────────────
const CategoryPills = ({
  categories, selected, onSelect,
}: {
  categories: string[]; selected: string; onSelect: (cat: string) => void;
}) => (
  <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
    {categories.map((cat) => {
      const isActive = selected === cat;
      const icon = CATEGORY_ICONS[cat.toLowerCase()] ?? <Tag className="w-3.5 h-3.5" />;
      return (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={`flex items-center gap-1.5 whitespace-nowrap px-4 py-2 rounded-full text-sm font-semibold border transition-all ${
            isActive
              ? "bg-gray-900 text-white border-gray-900 shadow-sm"
              : "bg-white text-gray-600 border-gray-200 hover:border-gray-400 hover:text-gray-900"
          }`}
        >
          {icon}
          {cat === "all" ? "All" : cat.charAt(0).toUpperCase() + cat.slice(1)}
        </button>
      );
    })}
  </div>
);

// ─── MAIN ────────────────────────────────────────────────────────────────────
const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const addToCart = useCartStore((s) => s.addToCart);

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState<SortOption>("default");
  const [categories, setCategories] = useState<string[]>(["all"]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const params = new URLSearchParams();
        if (search) params.append("search", search);
        if (selectedCategory !== "all") params.append("category", selectedCategory);
        if (sortBy !== "default") params.append("sort", sortBy);
        const res = await api.get(`/product?${params.toString()}`);
        setProducts(res.data);
        const cats = res.data.map((p: Product) => p.category).filter(Boolean);
        setCategories(["all", ...Array.from(new Set<string>(cats))]);
      } catch {
        setError("Failed to load products. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [search, selectedCategory, sortBy]);

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    toast.success(`${product.name} added!`, {
      description: `$${Number(product.price).toFixed(2)}`,
      duration: 2000,
    });
  };

  const hasFilters = search || selectedCategory !== "all" || sortBy !== "default";

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@700;800;900&family=DM+Sans:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />

      <div className="min-h-screen bg-gray-50" style={{ fontFamily: "'DM Sans', sans-serif" }}>

        <Hero onShopNow={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })} />
        <PerksBar />

        {/* Products */}
        <section id="products" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-xs font-bold tracking-widest text-indigo-600 uppercase mb-1">Our Catalogue</p>
              <h2
                className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                All Products
              </h2>
            </div>
            {!loading && (
              <p className="text-sm text-gray-400 hidden sm:block">
                {products.length} item{products.length !== 1 ? "s" : ""}
              </p>
            )}
          </div>

          <div className="mb-5">
            <CategoryPills categories={categories} selected={selectedCategory} onSelect={setSelectedCategory} />
          </div>

          <div className="flex flex-wrap gap-3 mb-8 items-center">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-9 py-2.5 text-sm border border-gray-200 rounded-xl bg-white outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
              />
              {search && (
                <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="relative">
              <SlidersHorizontal className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="appearance-none pl-9 pr-8 py-2.5 text-sm border border-gray-200 rounded-xl bg-white outline-none cursor-pointer focus:border-indigo-500"
              >
                {Object.entries(SORT_LABELS).map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>

            {hasFilters && (
              <button
                onClick={() => { setSearch(""); setSelectedCategory("all"); setSortBy("default"); }}
                className="flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium text-gray-600 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
              >
                <X className="w-3.5 h-3.5" /> Clear
              </button>
            )}
          </div>

          {loading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {[...Array(8)].map((_, i) => <SkeletonCard key={i} />)}
            </div>
          )}

          {error && (
            <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
              <div className="w-16 h-16 bg-rose-50 rounded-2xl flex items-center justify-center">
                <Frown className="w-7 h-7 text-rose-400" />
              </div>
              <p className="text-gray-700 font-semibold">{error}</p>
              <button onClick={() => window.location.reload()} className="px-5 py-2.5 bg-gray-900 text-white rounded-xl text-sm font-semibold">
                Try Again
              </button>
            </div>
          )}

          {!loading && !error && products.length === 0 && (
            <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center">
                <PackageSearch className="w-7 h-7 text-gray-400" />
              </div>
              <div>
                <p className="font-bold text-gray-900">No products found</p>
                <p className="text-sm text-gray-500 mt-1">Try adjusting your search or filters</p>
              </div>
              <button onClick={() => { setSearch(""); setSelectedCategory("all"); setSortBy("default"); }} className="px-5 py-2.5 bg-gray-900 text-white rounded-xl text-sm font-semibold">
                Clear Filters
              </button>
            </div>
          )}

          {!loading && !error && products.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {products.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  onViewDetails={(id) => navigate({ to: `/products/${id}` })}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </>
  );
};

export default HomePage;