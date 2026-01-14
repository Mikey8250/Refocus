import React from "react";
import { IoIosArrowRoundForward } from "react-icons/io";
import { motion } from "framer-motion";

function Card({ width, start, para, hover = false, heading, heading2 }) {
  return (
    <motion.div
      whileHover={{ backgroundColor: hover && "#7443ff", padding: "25px" }}
      className={`bg-zinc-800 rounded-xl ${width} p-5 min-h-[30rem] flex flex-col justify-between`}
    >
      <div>
        <div className="w-full flex justify-between items-center">
          <h3>{heading2}</h3>
          <IoIosArrowRoundForward />
        </div>
        <h1 className="text-3xl font-medium mt-5">{heading}</h1>
      </div>
      <div className="down w-full">
        {start === true ? (
          <>
            <h1 className="text-6xl font-semibold tracking-tight leading-none">
              Start a Project
            </h1>
            <button className="rounded-full py-2 px-6 mt-5 border-[1px] border-zinc-50">
              Contact us
            </button>
          </>
        ) : null}
        {para && (
          <p className="text-sm text-zinc-500 font-medium">
            Explore what drives our team.
          </p>
        )}
      </div>
    </motion.div>
  );
}

export default Card;
