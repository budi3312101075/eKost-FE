import React from "react";
import { TbPlus } from "react-icons/tb";

export const Button = (props) => {
  return (
    <>
      <div className="flex justify-end w-full mb-4 -mt-10">
        <button
          onClick={() => {
            document.getElementById(props.action).showModal();
          }}
          className="relative overflow-hidden flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold text-sm rounded-xl shadow-lg shadow-cyan-500/30 transform scale-[1.02] active:scale-95 group"
        >
          <span className="absolute inset-0 bg-cyan-500 opacity-0 transition-opacity duration-500 ease-in-out group-hover:opacity-100"></span>
          <span className="relative flex items-center gap-2 z-10">
            <TbPlus className="text-white text-lg transition-transform duration-300 group-hover:rotate-90" />
            <span>{props.name}</span>
          </span>
        </button>
      </div>
    </>
  );
};
