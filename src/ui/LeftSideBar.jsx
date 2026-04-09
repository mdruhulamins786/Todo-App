import React from "react";

const LeftSideBar = () => {
  return (
    <div className="md:h-screen w-full bg-gray-800 text-white flex flex-col items-center py-10 shadow-xl">
      {/* Avatar Section */}
      <div className="flex flex-col items-center">
        <div className="avatar">
          <div className="w-28 rounded-full ring-4 ring-primary ring-offset-4 ring-offset-gray-900 transition hover:scale-105 duration-300">
            <img src="https://i.ibb.co.com/j92dks8F/received-810260846841938.jpg" />
          </div>
        </div>

        <h3 className="mt-4 text-2xl font-bold tracking-wide">Md Ruhul Amin</h3>
        <p className="text-gray-400 text-sm">Frontend Developer</p>
      </div>

      {/* Divider */}
      <div className="w-3/4 border-t border-gray-700 my-6"></div>

      {/* Menu Section */}
      <ul className="menu w-full px-6 space-y-2">
        <li>
          <a className="hover:bg-primary hover:text-white rounded-lg transition duration-200">
            🏠 Dashboard
          </a>
        </li>
        <li>
          <a className="hover:bg-primary hover:text-white rounded-lg transition duration-200">
            📅 Calendar
          </a>
        </li>
        <li>
          <a className="hover:bg-primary hover:text-white rounded-lg transition duration-200">
            ✅ Todos
          </a>
        </li>
        <li>
          <a className="hover:bg-primary hover:text-white rounded-lg transition duration-200">
            ⚙️ Settings
          </a>
        </li>
      </ul>

      {/* Bottom Section */}
      <div className="mt-auto md:mb-20 text-center px-4">
        <button className="btn btn-primary w-full rounded-full">Logout</button>
        <p className="text-xs text-gray-500 mt-3">© 2026 Ruhul Amin</p>
      </div>
    </div>
  );
};

export default LeftSideBar;
