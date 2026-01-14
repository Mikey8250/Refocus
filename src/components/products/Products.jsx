import React, { useState } from "react";
import Product from "./Product";
import { motion } from "framer-motion";

import arqitel from "../../../public/videos/arqitel.webm";
import ttr from "../../../public/videos/ttr.webm";
import yir from "../../../public/videos/yir.webm";
import yahoo from "../../../public/videos/yahoo.webm";

function Products() {
  var products = [
    {
      title: "arquitel",
      description:
        "With a continuous 3D animation, we showcase Arqitel approach and show how migration data translates into real estate.",
      live: true,
      case: false,
    },
    {
      title: "ttr",
      description:
        "We've created an interactive site using generative AI to allow users to engage with our thinking about Ai, industry trends and design.",
      live: true,
      case: false,
    },
    {
      title: "yir 2022",
      description:
        "Our second year was filled with great events, exciting projects, awards and amazing people - so we made another showcase to celebrate.",
      live: true,
      case: true,
    },
    {
      title: "yahoo!",
      description:
        "We enhanced the New York Fashion Week, by creating a fully digital AR fashion experience for Yahoo and Maisie Wilen, featuring holographic 3D models and an integrated web shop.",
      live: true,
      case: true,
    },
  ];
  const [postion, setPostion] = useState(null);

  const mover = (val) => {
    setPostion(val * 23);
  };

  return (
    <div className="mt-32 relative">
      {products.map((elem, index) => (
        <Product elem={elem} count={index} mover={mover} />
      ))}
      <div className="w-full h-full absolute top-0 pointer-events-none">
        <motion.div
          initial={{ y: postion, x: "-50%" }}
          animate={{ y: postion + "rem" }}
          transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.5 }}
          className="window w-[32rem] h-[23rem] absolute left-[44%] overflow-hidden"
        >
          <motion.div
            animate={{ y: -postion + "rem" }}
            transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.5 }}
            className="w-full h-full"
          >
            {postion == 0 && (
              <video
                autoPlay
                muted
                loop
                src={arqitel}
                type="video/webm"
              ></video>
            )}
          </motion.div>
          <motion.div
            animate={{ y: -postion + "rem" }}
            transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.5 }}
            className="w-full h-full bg-sky-200"
          >
            <video autoPlay muted loop src={ttr} type="video/webm"></video>
          </motion.div>
          <motion.div
            animate={{ y: -postion + "rem" }}
            transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.5 }}
            className="w-full h-full bg-sky-300"
          >
            <video autoPlay muted loop src={yir} type="video/webm"></video>
          </motion.div>
          <motion.div
            animate={{ y: -postion + "rem" }}
            transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.5 }}
            className="w-full h-full bg-sky-400"
          >
            <video autoPlay muted loop src={yahoo} type="video/webm"></video>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

export default Products;
