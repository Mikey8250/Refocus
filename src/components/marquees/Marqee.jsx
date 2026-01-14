import React from "react";
import { motion } from "framer-motion";

function Marqee({ imagesUrl, direction }) {
  return (
    <div className="flex w-full">
      <motion.div
        initial={{ x: direction === "left" ? "0" : "-100%" }}
        animate={{ x: direction === "left" ? "-100%" : "0" }}
        transition={{ ease: "linear", duration: 20, repeat: Infinity }}
        className="flex flex-shrink-0 gap-40 py-10 pr-40"
      >
        {imagesUrl.map((url, index) => (
          <img key={index} src={url} alt="" />
        ))}
      </motion.div>
      <motion.div
        initial={{ x: direction === "left" ? "0" : "-100%" }}
        animate={{ x: direction === "left" ? "-100%" : "0%" }}
        transition={{ ease: "linear", duration: 20, repeat: Infinity }}
        className="flex flex-shrink-0 gap-40 py-10 pr-40"
      >
        {imagesUrl.map((url, index) => (
          <img key={index} src={url} alt="" />
        ))}
      </motion.div>
    </div>
  );
}

export default Marqee;
