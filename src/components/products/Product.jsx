import React from "react";
import Button from "../shared/Button";

function Product({ elem, count, mover }) {
  return (
    <div className="w-full py-20 text-white h-[23rem]">
      <div
        onMouseEnter={() => mover(count)}
        className="max-w-screen-xl mx-auto flex items-center justify-between"
      >
        <h1 className="capitalize font-medium text-6xl">{elem.title}</h1>
        <div className="dets w-1/3">
          <p className="mb-10">{elem.description}</p>
          <div className="flex gap-10 items-center">
            {elem.live && <Button title="Get Started" />}
            {elem.live && elem.case && <Button title="case study" />}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Product;
