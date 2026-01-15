import { FiHeart, FiHome, FiLogOut } from "react-icons/fi";

export const menuItems = [
  {
    label: "Dashboard",
    icon: <FiHome className="text-xl mr-3" />,
    path: "/dashboard",
  },
  {
    label: "Wishlist",
    icon: <FiHeart className="text-xl mr-3" />,
    path: "/wishlist",
  },
  {
    label: "Logout",
    icon: <FiLogOut className="text-xl mr-3" />,
    path: "/",
  },
];
