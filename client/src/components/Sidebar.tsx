import { Link, useLocation } from "react-router-dom";
import { sidebarlinks } from "../lib/constants";
import { LogOut } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../store/store";
import { removeUser } from "../store/userSlice";
import toast from "react-hot-toast";

const Sidebar = () => {
  const { pathname } = useLocation();
  const dispatch = useDispatch<AppDispatch>();
  const currentUser = useSelector((state: RootState) => state.user.currentUser);
  
  // Check if user is admin
  const isAdmin = currentUser?.user?.role === "admin";

  const handleLogout = () => {
    try {
      dispatch(removeUser());
      localStorage.removeItem("swap_token");
      toast.success("Logged out!");
    } catch {
      toast.error("Something went wrong!");
    }
  };

  // Filter sidebar links based on role
  const filteredLinks = sidebarlinks.filter(link => {
    // Admin-only routes
    if (link.route.startsWith('/admin')) {
      return isAdmin;
    }
    // Show all other routes to everyone
    return true;
  });

  return (
    <section className="lg:w-64 w-fit h-screen bg-gradient-to-b from-gray-900 to-black fixed top-0 left-0 pt-24 px-3 overflow-y-auto custom-scrollbar hidden sm:flex flex-col justify-between border-r border-gray-800">
      <div className="w-full flex flex-col gap-2">
        {filteredLinks.map(({ label, route, icon: Icon }) => {
          const isActive = pathname === route || pathname.startsWith(`${route}/`);
          return (
            <Link
              to={route}
              key={label}
              className={`flex gap-3 items-center px-4 py-3 rounded-xl transition-all duration-200 group
                ${isActive 
                  ? "bg-orange-600 text-white shadow-lg shadow-orange-600/50" 
                  : "text-gray-400 hover:bg-gray-800 hover:text-white"
                }
              `}
            >
              <Icon 
                size={22} 
                className={`${isActive ? "text-white" : "text-gray-400 group-hover:text-white"}`} 
              />
              <p className={`font-medium text-sm max-lg:hidden ${isActive ? "text-white" : "text-gray-400 group-hover:text-white"}`}>
                {label}
              </p>
            </Link>
          );
        })}
      </div>
      
      {currentUser && (
        <div className="w-full pb-6">
          <div className="bg-gray-800/50 rounded-xl p-4 mb-4 max-lg:hidden">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-orange-600 flex items-center justify-center text-white font-bold">
                {currentUser.user.name.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white font-semibold text-sm truncate">{currentUser.user.name}</p>
                <p className="text-gray-400 text-xs truncate">{currentUser.user.email}</p>
              </div>
            </div>
            {isAdmin && (
              <div className="mt-2">
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold bg-orange-600/20 text-orange-400 border border-orange-600/30">
                  Admin
                </span>
              </div>
            )}
          </div>
          
          <button
            onClick={handleLogout}
            className="w-full px-4 py-3 text-gray-400 hover:text-white hover:bg-red-600/20 rounded-xl font-medium flex items-center gap-3 transition-all duration-200 group"
          >
            <LogOut size={22} className="text-gray-400 group-hover:text-red-500" />
            <span className="text-sm max-lg:hidden">Log out</span>
          </button>
        </div>
      )}
    </section>
  );
};

export default Sidebar;
