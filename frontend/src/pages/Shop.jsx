import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useGetFilteredProductsQuery } from "../redux/api/productApiSlice";
import { useFetchCategoriesQuery } from "../redux/api/categoryApiSlice";
import { motion, AnimatePresence } from "framer-motion";
import { Filter, X, SlidersHorizontal, PackageSearch } from "lucide-react";

import {
  setCategories,
  setProducts,
  setChecked,
} from "../redux/features/shop/shopSlice";
import Loader from "../components/Loader";
import ProductCard from "./Products/ProductCard";

const Shop = () => {
  const dispatch = useDispatch();
  const { categories, products, checked, radio } = useSelector(
    (state) => state.shop
  );

  const categoriesQuery = useFetchCategoriesQuery();
  const [priceFilter, setPriceFilter] = useState("");
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const filteredProductsQuery = useGetFilteredProductsQuery({
    checked,
    radio,
  });

  useEffect(() => {
    if (!categoriesQuery.isLoading) {
      dispatch(setCategories(categoriesQuery.data));
    }
  }, [categoriesQuery.data, dispatch]);

  useEffect(() => {
    if (!checked.length || !radio.length) {
      if (!filteredProductsQuery.isLoading) {
        const filteredProducts = filteredProductsQuery.data.filter(
          (product) => {
            return (
              product.price.toString().includes(priceFilter) ||
              product.price === parseInt(priceFilter, 10)
            );
          }
        );
        dispatch(setProducts(filteredProducts));
      }
    }
  }, [checked, radio, filteredProductsQuery.data, dispatch, priceFilter]);

  const handleBrandClick = (brand) => {
    const productsByBrand = filteredProductsQuery.data?.filter(
      (product) => product.brand === brand
    );
    dispatch(setProducts(productsByBrand));
  };

  const handleCheck = (value, id) => {
    const updatedChecked = value
      ? [...checked, id]
      : checked.filter((c) => c !== id);
    dispatch(setChecked(updatedChecked));
  };

  const uniqueBrands = [
    ...Array.from(
      new Set(
        filteredProductsQuery.data
          ?.map((product) => product.brand)
          .filter((brand) => brand !== undefined)
      )
    ),
  ];

  const handlePriceChange = (e) => {
    setPriceFilter(e.target.value);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  const SidebarContent = () => (
    <div className="space-y-8">
      {/* Categories */}
      <div>
        <h3 className="text-lg font-bold mb-4 flex items-center text-white">
          <Filter size={18} className="mr-2 text-pink-500" /> Categories
        </h3>
        <div className="space-y-3 pl-2">
          {categories?.map((c) => (
            <label key={c._id} className="flex items-center space-x-3 cursor-pointer group">
              <div className="relative flex items-center">
                <input
                  type="checkbox"
                  onChange={(e) => handleCheck(e.target.checked, c._id)}
                  className="peer h-5 w-5 cursor-pointer appearance-none rounded border border-white/20 bg-white/5 checked:border-pink-500 checked:bg-pink-500 transition-all"
                />
                <svg
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 peer-checked:opacity-100 w-3 h-3 text-white pointer-events-none"
                  fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-gray-400 group-hover:text-white transition-colors">{c.name}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="h-px bg-white/10 w-full" />

      {/* Brands */}
      <div>
        <h3 className="text-lg font-bold mb-4 flex items-center text-white">
          <PackageSearch size={18} className="mr-2 text-purple-500" /> Brands
        </h3>
        <div className="space-y-3 pl-2 max-h-[250px] overflow-y-auto pr-2 custom-scrollbar">
          {uniqueBrands?.map((brand) => (
            <label key={brand} className="flex items-center space-x-3 cursor-pointer group">
              <div className="relative flex items-center">
                <input
                  type="radio"
                  name="brand"
                  onChange={() => handleBrandClick(brand)}
                  className="peer h-5 w-5 cursor-pointer appearance-none rounded-full border border-white/20 bg-white/5 checked:border-purple-500 transition-all"
                />
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-purple-500 opacity-0 peer-checked:opacity-100 transition-all pointer-events-none" />
              </div>
              <span className="text-gray-400 group-hover:text-white transition-colors">{brand}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="h-px bg-white/10 w-full" />

      {/* Price */}
      <div>
        <h3 className="text-lg font-bold mb-4 flex items-center text-white">
          <SlidersHorizontal size={18} className="mr-2 text-blue-500" /> Price Filter
        </h3>
        <div className="pl-2">
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">$</span>
            <input
              type="number"
              placeholder="Enter Max Price"
              value={priceFilter}
              onChange={handlePriceChange}
              className="w-full pl-8 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-all"
            />
          </div>
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full py-3 mt-6 border border-white/20 rounded-xl text-white hover:bg-white/10 transition-colors font-medium flex items-center justify-center gap-2"
        onClick={() => window.location.reload()}
      >
        <X size={18} /> Reset Filters
      </motion.button>
    </div>
  );

  return (
    <div className="pt-8 pb-20 px-4 md:px-8 max-w-[1600px] mx-auto min-h-screen">

      {/* Page Header */}
      <div className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-2">
            Explore Collection
          </h1>
          <p className="text-gray-400">Discover {products?.length || 0} premium products</p>
        </div>

        {/* Mobile Filter Toggle */}
        <button
          onClick={() => setShowMobileFilters(true)}
          className="md:hidden flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white font-medium"
        >
          <Filter size={18} /> Filters
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-8 relative items-start">

        {/* Desktop Sidebar */}
        <div className="hidden md:block w-72 shrink-0 sticky top-8">
          <div className="glass p-6 rounded-2xl border border-white/10 shadow-xl">
            <SidebarContent />
          </div>
        </div>

        {/* Mobile Sidebar Overlay */}
        <AnimatePresence>
          {showMobileFilters && (
            <>
              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/80 z-[100] md:hidden backdrop-blur-sm"
                onClick={() => setShowMobileFilters(false)}
              />
              <motion.div
                initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="fixed inset-y-0 left-0 w-80 bg-[#09090b] z-[101] md:hidden border-r border-white/10 overflow-y-auto"
              >
                <div className="p-6">
                  <div className="flex justify-between items-center mb-8">
                    <h2 className="text-2xl font-bold">Filters</h2>
                    <button onClick={() => setShowMobileFilters(false)} className="p-2 bg-white/10 rounded-full hover:bg-white/20">
                      <X size={20} />
                    </button>
                  </div>
                  <SidebarContent />
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Products Grid */}
        <div className="flex-1 w-full relative min-h-[500px]">
          {filteredProductsQuery.isLoading ? (
            <div className="absolute inset-0 flex items-center justify-center">
              <Loader />
            </div>
          ) : products?.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center py-20 text-center glass border border-white/10 rounded-2xl"
            >
              <PackageSearch size={64} className="text-gray-500 mb-4 opacity-50" />
              <h3 className="text-2xl font-bold mb-2">No Products Found</h3>
              <p className="text-gray-400 max-w-md">Try adjusting your category, brand, or price filters to find what you're looking for.</p>
              <button
                onClick={() => window.location.reload()}
                className="mt-6 px-6 py-2 bg-pink-600 hover:bg-pink-500 rounded-full font-medium transition-colors"
              >
                Clear Filters
              </button>
            </motion.div>
          ) : (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4 gap-6"
            >
              {products?.map((p) => (
                <motion.div variants={itemVariants} key={p._id} className="h-full">
                  {/* Reuse the existing modernized ProductCard but wrapper styling */}
                  <div className="h-full w-full">
                    <ProductCard p={p} />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Shop;
