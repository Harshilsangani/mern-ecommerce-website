import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useLogoutMutation } from "../../redux/api/usersApiSlice";
import { logout } from "../../redux/features/auth/authSlice";
import FavoritesCount from "../Products/FavoritesCount";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  ShoppingBag,
  ShoppingCart,
  Heart,
  LogIn,
  UserPlus,
  ChevronDown,
  LayoutDashboard,
  Box,
  List,
  ClipboardList,
  Users,
  User,
  LogOut
} from "lucide-react";

const Navigation = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const { cartItems } = useSelector((state) => state.cart);

  const [isHovered, setIsHovered] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const [logoutApiCall] = useLogoutMutation();

  const logoutHandler = async () => {
    try {
      await logoutApiCall().unwrap();
      dispatch(logout());
      navigate("/login");
    } catch (error) {
      console.error(error);
    }
  };

  const navItems = [
    { name: "Home", path: "/", icon: <Home size={22} /> },
    { name: "Shop", path: "/shop", icon: <ShoppingBag size={22} /> },
    {
      name: "Cart",
      path: "/cart",
      icon: <ShoppingCart size={22} />,
      badge: cartItems.length > 0 ? cartItems.reduce((a, c) => a + c.qty, 0) : null
    },
    {
      name: "Favorites",
      path: "/favorite",
      icon: <Heart size={22} />,
      customBadge: <FavoritesCount />
    },
  ];

  return (
    <motion.div
      initial={{ width: "80px" }}
      animate={{ width: isHovered ? "250px" : "80px" }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => { setIsHovered(false); setDropdownOpen(false); }}
      className="fixed left-0 top-0 h-screen z-50 glass border-r border-white/10 flex flex-col justify-between py-8 transition-all duration-300 ease-out hidden md:flex"
      style={{
        background: "linear-gradient(180deg, rgba(20,20,25,0.8) 0%, rgba(10,10,15,0.9) 100%)",
        backdropFilter: "blur(20px)"
      }}
    >
      <div className="flex flex-col space-y-4 px-4 w-full overflow-hidden">
        {/* Logo Section */}
        <div className="flex items-center mb-6 pl-1 h-12 mt-4">
          <div className="min-w-[40px] w-10 h-10 rounded-xl bg-gradient-to-tr from-pink-500 to-purple-500 flex items-center justify-center shadow-lg shadow-pink-500/20 shrink-0">
            <span className="text-white font-bold text-xl">E.</span>
          </div>
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="ml-4 whitespace-nowrap overflow-hidden origin-left"
              >
                <span className="text-2xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                  Store<span className="text-pink-500">.</span>
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link key={item.name} to={item.path}>
              <motion.div
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center p-3 rounded-xl transition-colors relative ${isActive ? 'bg-white/10 text-pink-400' : 'text-gray-400 hover:text-white'}`}
              >
                <div className="min-w-[24px] flex justify-center">
                  {item.icon}
                </div>

                <AnimatePresence>
                  {isHovered && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="ml-4 font-medium whitespace-nowrap"
                    >
                      {item.name}
                    </motion.span>
                  )}
                </AnimatePresence>

                {/* Badges */}
                {item.badge && (
                  <div className={`absolute ${isHovered ? 'right-4 top-1/2 -translate-y-1/2' : 'top-1 right-1'} bg-pink-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full`}>
                    {item.badge}
                  </div>
                )}
                {item.customBadge && (
                  <div className={`absolute ${isHovered ? 'right-4 top-1/2 -translate-y-1/2' : 'top-1 right-1'}`}>
                    {item.customBadge}
                  </div>
                )}

                {/* Active Indicator */}
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute left-0 w-1 h-8 bg-pink-500 rounded-r-full"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </motion.div>
            </Link>
          );
        })}
      </div>

      <div className="px-4 relative">
        {userInfo ? (
          <div className="flex flex-col relative pt-4 border-t border-white/10">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center p-3 rounded-xl hover:bg-white/5 text-gray-300 transition-colors w-full"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold">
                {userInfo.username.charAt(0).toUpperCase()}
              </div>

              <AnimatePresence>
                {isHovered && (
                  <>
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="ml-3 font-medium whitespace-nowrap flex-1 text-left"
                    >
                      {userInfo.username}
                    </motion.span>
                    <motion.div
                      animate={{ rotate: dropdownOpen ? 180 : 0 }}
                    >
                      <ChevronDown size={18} />
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </motion.button>

            <AnimatePresence>
              {dropdownOpen && isHovered && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute bottom-16 left-4 right-4 bg-gray-900 border border-white/10 rounded-xl overflow-hidden shadow-2xl z-50 py-2"
                >
                  {userInfo.isAdmin && (
                    <>
                      <Link to="/admin/dashboard" className="flex items-center px-4 py-2 hover:bg-white/10 text-sm text-gray-300 hover:text-white transition-colors"><LayoutDashboard size={14} className="mr-2" /> Dashboard</Link>
                      <Link to="/admin/productlist" className="flex items-center px-4 py-2 hover:bg-white/10 text-sm text-gray-300 hover:text-white transition-colors"><Box size={14} className="mr-2" /> Products</Link>
                      <Link to="/admin/categorylist" className="flex items-center px-4 py-2 hover:bg-white/10 text-sm text-gray-300 hover:text-white transition-colors"><List size={14} className="mr-2" /> Categories</Link>
                      <Link to="/admin/orderlist" className="flex items-center px-4 py-2 hover:bg-white/10 text-sm text-gray-300 hover:text-white transition-colors"><ClipboardList size={14} className="mr-2" /> Orders</Link>
                      <Link to="/admin/userlist" className="flex items-center px-4 py-2 hover:bg-white/10 text-sm text-gray-300 hover:text-white transition-colors"><Users size={14} className="mr-2" /> Users</Link>
                      <div className="h-px bg-white/10 my-1 mx-2" />
                    </>
                  )}
                  <Link to="/profile" className="flex items-center px-4 py-2 hover:bg-white/10 text-sm text-gray-300 hover:text-white transition-colors"><User size={14} className="mr-2" /> Profile</Link>
                  <button onClick={logoutHandler} className="w-full text-left flex items-center px-4 py-2 hover:bg-pink-500/20 text-sm text-pink-400 hover:text-pink-300 transition-colors"><LogOut size={14} className="mr-2" /> Logout</button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ) : (
          <div className="flex flex-col space-y-2 pt-4 border-t border-white/10">
            <Link to="/login">
              <motion.div
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center p-3 rounded-xl text-gray-400 hover:text-white transition-colors"
              >
                <div className="min-w-[24px] flex justify-center"><LogIn size={22} /></div>
                <AnimatePresence>
                  {isHovered && <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="ml-4 font-medium whitespace-nowrap">Login</motion.span>}
                </AnimatePresence>
              </motion.div>
            </Link>
            <Link to="/register">
              <motion.div
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center p-3 rounded-xl text-gray-400 hover:text-white transition-colors"
              >
                <div className="min-w-[24px] flex justify-center"><UserPlus size={22} /></div>
                <AnimatePresence>
                  {isHovered && <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="ml-4 font-medium whitespace-nowrap">Register</motion.span>}
                </AnimatePresence>
              </motion.div>
            </Link>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Navigation;
