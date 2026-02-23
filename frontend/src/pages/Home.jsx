import { Link, useParams } from "react-router-dom";
import { useGetProductsQuery } from "../redux/api/productApiSlice";
import Loader from "../components/Loader";
import Message from "../components/Message";
import Header from "../components/Header";
import Product from "./Products/Product";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

const Home = () => {
  const { keyword } = useParams();
  const { data, isLoading, isError } = useGetProductsQuery({ keyword });

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <div className="pt-10 md:pt-20">
      {!keyword ? <Header /> : null}

      {!keyword && !isLoading && !isError && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative px-6 py-20 md:py-32 rounded-3xl overflow-hidden glass mb-16"
        >
          {/* Background decorative elements */}
          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[150%] bg-pink-600/20 blur-[120px] rounded-full mix-blend-screen" />
          <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[150%] bg-purple-600/20 blur-[120px] rounded-full mix-blend-screen" />

          <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass bg-white/5 border border-white/10 text-pink-400 font-semibold mb-6 text-sm"
            >
              <Sparkles size={16} /> Welcome to the Future of Shopping
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 bg-clip-text text-transparent bg-gradient-to-r from-white via-pink-200 to-white/60">
              Discover Premium <br className="hidden md:block" /> Tech & Gear.
            </h1>

            <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl text-balance">
              Elevate your lifestyle with our curated collection of cutting-edge electronics, fashion, and accessories.
            </p>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/shop"
                className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-pink-600 text-white font-bold rounded-full overflow-hidden transition-all shadow-[0_0_40px_rgba(236,72,153,0.4)] hover:shadow-[0_0_60px_rgba(236,72,153,0.6)]"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                <span className="relative">Start Exploring</span>
                <ArrowRight size={20} className="relative group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </motion.div>
      )}

      {isLoading ? (
        <Loader />
      ) : isError ? (
        <Message variant="danger">
          {isError?.data.message || isError.error}
        </Message>
      ) : (
        <div className="px-4">
          <div className="flex justify-between items-end mb-10">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              {keyword ? 'Search Results' : 'Trending Now'}
              <div className="h-1 w-20 bg-gradient-to-r from-pink-500 to-purple-500 mt-2 rounded-full" />
            </h2>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          >
            {data.products.map((product) => (
              <motion.div variants={itemVariants} key={product._id} className="h-full">
                <Product product={product} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Home;
