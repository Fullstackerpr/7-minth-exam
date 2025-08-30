import { ChartColumn, UserRoundPlus, UsersRound } from "lucide-react";
import { memo } from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="w-[250px] h-screen overflow-auto bg-white border-r border-slate-200">
      <div className="p-4 flex items-center border-b border-slate-200 h-16 ">
        <div className="text-xl font-bold">Dashboard</div>
      </div>
      <div>
        <ul className="mt-4">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                `flex items-center gap-2 py-3 pl-4 border-l-4 transition-colors duration-200 hover:bg-gray-100 ${
                  isActive
                    ? "border-blue-500 text-blue-500 font-semibold"
                    : "border-transparent text-black"
                }`
              }
            >
              <ChartColumn />
              <p>Statistic</p>
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/students"
              className={({ isActive }) =>
                `flex items-center gap-2 py-3 pl-4 border-l-4 transition-colors duration-200 hover:bg-gray-100 ${
                  isActive
                    ? "border-blue-500 text-blue-500 font-semibold"
                    : "border-transparent text-black"
                }`
              }
            >
              <UsersRound />
              <p>Students</p>
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/create-student"
              className={({ isActive }) =>
                `flex items-center gap-2 py-3 pl-4 border-l-4 transition-colors duration-200 hover:bg-gray-100 ${
                  isActive
                    ? "border-blue-500 text-blue-500 font-semibold"
                    : "border-transparent text-black"
                }`
              }
            >
              <UserRoundPlus />
              <p>Create Student</p>
            </NavLink>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default memo(Sidebar);
