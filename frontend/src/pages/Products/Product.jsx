import { Link } from "react-router-dom";
import HeartIcon from "./HeartIcon";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const Product = ({ product }) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="group relative flex flex-col justify-between h-full bg-white/5 border border-white/10 rounded-2xl overflow-hidden glass transition-all hover:bg-white/10 hover:border-pink-500/30 hover:shadow-[0_8px_30px_rgba(236,72,153,0.15)]"
    >
      <div className="relative aspect-square overflow-hidden bg-white/5">
        <Link to={`/product/${product._id}`}>
          <motion.img
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.4 }}
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </Link>
        <div className="absolute top-3 right-3 z-10">
          <HeartIcon product={product} />
        </div>
      </div>

      <div className="p-5 flex flex-col grow justify-between">
        <Link to={`/product/${product._id}`} className="block mb-2 group-hover:text-pink-400 transition-colors">
          <div className="flex justify-between items-start gap-2">
            <h2 className="text-lg font-semibold leading-tight line-clamp-2">
              {product.name}
            </h2>
            <ArrowUpRight size={18} className="opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all text-pink-500" />
          </div>
        </Link>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-xl font-bold text-white bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-purple-400">
            ${product.price}
          </span>
          <button className="px-3 py-1.5 text-xs font-medium bg-pink-500/10 text-pink-400 border border-pink-500/20 rounded-full hover:bg-pink-500 hover:text-white transition-colors">
            View Details
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default Product;
