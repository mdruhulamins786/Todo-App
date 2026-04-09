import { useContext, useState, useRef, useEffect } from "react";
import { TodoContext } from "../context/TodoContext";
import { gsap } from "gsap";

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [direction, setDirection] = useState(0);
  const calendarRef = useRef(null);

  const { onDateSelect, todos } = useContext(TodoContext);

  const today = new Date();

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  useEffect(() => {
    if (!calendarRef.current) return;

    gsap.fromTo(
      calendarRef.current,
      { x: direction * 100, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.4, ease: "power2.out" },
    );
  }, [currentDate]);

  const formatDate = (day) =>
    `${String(day).padStart(2, "0")}-${String(month + 1).padStart(2, "0")}-${year}`;

  const handleDateClick = (day) => {
    const dateStr = formatDate(day);
    onDateSelect?.(dateStr);
  };

  const changeMonth = (offset) => {
    setDirection(offset);
    setCurrentDate(new Date(year, month + offset, 1));
  };

  const hasTodo = (dateStr) => todos?.some((todo) => todo.date === dateStr);

  const isToday = (day) =>
    day === today.getDate() &&
    month === today.getMonth() &&
    year === today.getFullYear();

  return (
    <div
      className="w-full max-w-sm md:max-w-md mx-auto 
      p-4 md:p-5 rounded-2xl md:rounded-3xl 
      bg-gray-900 border border-white/20 
      shadow-xl text-white"
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-4 md:mb-6">
        <button
          onClick={() => changeMonth(-1)}
          className="text-lg px-2 py-1 rounded hover:bg-white/10"
        >
          ←
        </button>

        <h2 className="text-base md:text-xl font-semibold text-center">
          {currentDate.toLocaleString("default", { month: "long" })} {year}
        </h2>

        <button
          onClick={() => changeMonth(1)}
          className="text-lg px-2 py-1 rounded hover:bg-white/10"
        >
          →
        </button>
      </div>

      {/* Calendar Body */}
      <div ref={calendarRef}>
        {/* Days */}
        <div className="grid grid-cols-7 text-[10px] md:text-sm text-gray-400 mb-2 md:mb-3">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <div key={d}>{d}</div>
          ))}
        </div>

        {/* Dates */}
        <div className="grid grid-cols-7 gap-1 md:gap-2">
          {Array(firstDayOfMonth)
            .fill(null)
            .map((_, i) => (
              <div key={i}></div>
            ))}

          {Array.from({ length: daysInMonth }, (_, i) => {
            const day = i + 1;
            const dateStr = formatDate(day);

            return (
              <button
                key={day}
                onClick={() => handleDateClick(day)}
                className="
                  relative 
                  h-8 w-8 md:h-10 md:w-10 
                  text-xs md:text-sm
                  flex items-center justify-center 
                  rounded-lg md:rounded-xl 
                  hover:bg-white/20 
                  transition
                "
              >
                {day}

                {hasTodo(dateStr) && (
                  <span className="absolute bottom-1 w-1 h-1 md:w-1.5 md:h-1.5 bg-green-400 rounded-full"></span>
                )}

                {isToday(day) && (
                  <span className="absolute inset-0 border border-blue-400 rounded-lg md:rounded-xl"></span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="flex justify-center mt-3">
        <button
          className="text-xs md:text-sm px-3 py-1 rounded-full 
          bg-purple-500 hover:bg-purple-600 transition"
          onClick={() => onDateSelect(null)}
        >
          Show All Todo
        </button>
      </div>
    </div>
  );
};

export default Calendar;
