import { useEffect, useRef } from "react";
import { gsap } from "gsap";

import TodoCounting from "./components/TodoCounting";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import Calendar from "./ui/Calendar";
import LeftSideBar from "./ui/LeftSideBar";

const App = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.from(".sidebar", {
        x: -80,
        opacity: 0,
        duration: 0.6,
      });

      tl.from(".main", { opacity: 0, y: 40, duration: 0.6 }, "-=0.3");

      tl.from(".calendar", { x: 80, opacity: 0, duration: 0.6 }, "-=0.4");

      tl.from(".item", {
        opacity: 0,
        y: 20,
        stagger: 0.15,
        duration: 0.4,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div>
      <div className="min-h-screen  bg-gray-900 transition-colors duration-500 p-2 md:p-6">
        <div
          ref={containerRef}
          className="w-full max-w-7xl mx-auto h-auto md:h-[90vh] 
          bg-gray-800/40 backdrop-blur-xl 
          rounded-2xl md:rounded-3xl shadow-xl 
          flex flex-col lg:flex-row overflow-hidden"
        >
          {/* Sidebar */}
          <div className="sidebar lg:w-72 w-full">
            <LeftSideBar />
          </div>

          {/* Main */}
          <div className="main flex-1 p-4 md:p-6 overflow-y-auto space-y-4">
            <div className="item">
              <TodoInput />
            </div>

            <div className="item">
              <TodoCounting />
            </div>

            <div className="item">
              <TodoList />
            </div>
          </div>

          {/* Calendar */}
          <div className="calendar w-full lg:w-80 p-4 md:p-5 bg-gray-800">
            <Calendar />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
