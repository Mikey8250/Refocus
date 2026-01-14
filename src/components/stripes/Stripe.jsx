import React from "react";
import Stripes from "./Stripes";

function Stripe({ val }) {
  return (
    <div className="w-[16.66%] px-5 py-4 border-t-[1.2px] border-b-[1.2px] border-r-[1.2px] border-zinc-700 flex items-center justify-between">
      <img className="h-7" src={val.url} alt="" />
      <span className="font-semibold">{val.number}</span>
    </div>
  );
}

export default Stripe;
