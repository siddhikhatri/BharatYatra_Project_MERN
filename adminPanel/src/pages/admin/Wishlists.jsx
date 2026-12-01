import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, Trash2, Heart } from "lucide-react";
import axios from "axios";

export default function Wishlists() {

  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  
useEffect(() => {
  const fetchWishlist = async () => {
    try {
      const res = await axios.get("http://localhost:3000/admin/wishlist");
      setWishlist(res.data);
    } catch (err) {
      console.log("Error fetching wishlist", err);
    } finally {
      setLoading(false);
    }
  };
  
    fetchWishlist();
  }, []);

  const filteredWishlist = wishlist.filter((item) =>
    item.userId?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.packageId?.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  

  if (loading) {
    return <div className="p-6">Loading wishlist...</div>;
  }

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="flex items-center gap-3 text-2xl font-bold text-black">
          <Heart className="w-6 h-6 text-red-500 fill-red-500" />
          User Wishlist
        </h1>
        <p className="text-black">Total {wishlist.length} Items</p>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400"/>
        <input
          type="text"
          placeholder="Search by user or package..."
          value={searchTerm}
          onChange={(e)=>setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border rounded-lg"
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border shadow-lg overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-4 text-center">User</th>
              <th className="px-6 py-4 text-center">Email</th>
              <th className="px-6 py-4 text-center">Package</th>
              <th className="px-6 py-4 text-center">Added On</th>
              {/* <th className="px-6 py-4 text-left">Action</th> */}
            </tr>
          </thead>

          <tbody>

            {filteredWishlist.map((item, index) => (
              <motion.tr
                key={item._id}
                initial={{opacity:0,y:10}}
                animate={{opacity:1,y:0}}
                transition={{delay:index*0.05}}
                className="border-b"
              >

                {/* User Name */}
                <td className="px-6 py-4 font-medium text-center">
                  {item.userId?.name}
                </td>

                {/* Email */}
                <td className="px-6 py-4 font-medium text-center">
                  {item.userId?.email}
                </td>

                {/* Package */}
                <td className="px-6 py-4 font-medium text-center">
                  {item.packageId?.name}
                </td>

                {/* Date */}
                <td className="px-6 py-4 font-medium text-center">
                  {new Date(item.createdAt).toLocaleDateString()}
                </td>

                {/* Delete */}
                {/* <td className="px-6 py-4">
                  <button
                    onClick={() => deleteWishlist(item._id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 size={18}/>
                  </button>
                </td> */}

              </motion.tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}