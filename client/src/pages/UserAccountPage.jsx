import { useContext } from "react";
import { UserContext } from "../UserContext";
import { Navigate, Link } from "react-router-dom";
import axios from 'axios';
import { RxExit } from "react-icons/rx";

export default function UserAccountPage() {
  const {user, setUser} = useContext(UserContext);

  if(!user){
    return <Navigate to={'/login'} />
  }

  const logout = async () => {
    await axios.post('/logout');
    setUser(null);
  }

  return (
    <div className="flex justify-center items-center mt-20 px-4 mb-20">
      <div className="bg-white dark:bg-gray-800 shadow-xl rounded-2xl w-full max-w-lg overflow-hidden border border-gray-100 dark:border-gray-700 transition-colors duration-300">
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 h-32 w-full flex justify-center items-center relative">
          <div className="absolute -bottom-12 w-24 h-24 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center text-4xl shadow-lg border-4 border-white dark:border-gray-800 font-bold text-primary dark:text-blue-400">
            {user.name && user.name.length > 0 ? user.name[0].toUpperCase() : '?'}
          </div>
        </div>
        <div className="mt-16 px-6 pb-8 text-center text-gray-900 dark:text-gray-100">
          <h2 className="text-2xl font-bold">{user.name}</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">{user.email}</p>
          
          <div className="flex gap-4 justify-center mt-8 flex-wrap">
            <Link to="/wallet" className="px-6 py-2 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 font-semibold transition-colors">
              My Wallet
            </Link>
            <Link to="/createEvent" className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold transition-colors">
              Create Event
            </Link>
          </div>

          <div className="mt-10 pt-6 border-t border-gray-100 dark:border-gray-700">
            <button onClick={logout} className="flex items-center justify-center gap-2 w-full py-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-gray-700 rounded-lg transition-colors font-medium cursor-pointer">
              <RxExit size={20} />
              Log out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
