import React, { useContext } from "react";
import { assets } from "../assets/assets";
import { useNavigate } from 'react-router-dom';
import { AppContent } from "../context/AppContext";

const Navibar = () => {
  const navigate = useNavigate();
  const { userData, backendUrl, setUserData, setisLoggedin } = useContext(AppContent);

  return (
    <div className="w-full flex justify-between items-center p-4 sm:p-6 sm:px-24 absolute top-0">
      <img src={assets.logo} alt="" className="w-28 sm:w-32" />

      {userData?.name ? (
        <div>
          {userData.name[0].toUpperCase()}
        </div>
      ) : (
        <button
          onClick={() => navigate('/login')}
          className="flex items-center gap-2 border border-gray-500 rounded-full px-6 py-2 text-gray-800 hover:bg-gray-100 transition-all"
        >
          Login <img src={assets.arrow_icon} alt="" />
        </button>
      )}
    </div>
  );
};

export default Navibar;


// export default Navibar;

// import React, { useContext } from "react";
// import { assets } from "../assets/assets";
// import { useNavigate } from "react-router-dom";
// import { AppContent } from "../context/AppContext";

// const Navibar = () => {
//   const navigate = useNavigate();
//   const { userData, backendUrl, setUserData, setisLoggedin } =
//     useContext(AppContent);

//   return (
//     <div className="w-full flex justify-between items-center p-4 sm:p-6 sm:px-24 absolute top-0">
//       <img src={assets.logo} alt="" className="w-28 sm:w-32" />

//       {userData?.name ? (
//         <div className="w-8 h-8 flex justify-center items-center rounded-full bg-black text-white relative group">
//           {/* {userData.name[0].toUpperCase()}
//           <div className="absolute hidden group-hover:block top-10 right-0 z-10 bg-white shadow-lg rounded p-2 w-32">
//             <ul className="text-sm text-gray-700">
//               {!userData.isAccountVerified && <li className="hover:bg-gray-100 p-2 rounded">Verify email</li>}

//               <li className="hover:bg-gray-100 p-2 rounded">Logout</li>
//             </ul>
//           </div> */}
//         </div>
//       ) : (
//         <button
//           onClick={() => navigate("/login")}
//           className="flex items-center gap-2 border border-gray-500 rounded-full px-6 py-2 text-gray-800 hover:bg-gray-100 transition-all"
//         >
//           Login <img src={assets.arrow_icon} alt="" />
//         </button>
//       )}
//     </div>
//   );
// };

// export default Navibar;
