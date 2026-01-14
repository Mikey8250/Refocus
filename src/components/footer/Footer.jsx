import React from "react";

function Footer() {
  return (
    <div className="w-full">
      <div className="max-w-screen-xl mx-auto py-10 flex gap-32">
        <div className="basis-1/2 ">
          <h1 className="text-[12rem] font-semibold leading-none tracking-tight">
            refokus.
          </h1>
        </div>
        <div className="basis-1/2 flex gap-5">
          <div className="basis-1/3 gap-4">
            <h4 className="mb-10 capitalize text-zinc-500">social</h4>
            {["Instagram", "Twitter", "LinkedIn"].map((item, index) => {
              return (
                <a key={index} className="block mt-2 capitalize text-zinc-500">
                  {item}
                </a>
              );
            })}
          </div>
          <div className="basis-1/3 gap-4">
            <h4 className="mb-10 capitalize text-zinc-500">Sitemaps</h4>
            {["Home", "Work", "Careers", "contact"].map((item, index) => {
              return (
                <a key={index} className="block mt-2 capitalize text-zinc-300">
                  {item}
                </a>
              );
            })}
          </div>
          <div className="basis-1/3 flex flex-col">
            <p className="text-end">
              Refokus is pioneering digital agency driven by design and
              empowered by technology.
            </p>
            <img
              className="mt-10 ml-auto w-24 px-4 py-1 bg-blue-600"
              src="https://assets-global.website-files.com/6334198f239547d0f9cd84b3/63349803431f1562dccf1802_refokus%20logo.svg"
              alt=""
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
