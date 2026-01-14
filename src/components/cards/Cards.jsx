import React from "react";
import Card from "./Card";

function Cards() {
  return (
    <div className="w-full">
      <div className="max-w-screen-xl mx-auto py-20 flex gap-3">
        <Card
          width={"basis-1/3"}
          start={false}
          para={true}
          heading2={"Up Next: News"}
          heading={"Insights and behind the scenes"}
        />
        <Card
          width={"basis-2/3"}
          hover={true}
          start={true}
          heading2={"Get in Touch"}
          heading={"Let's get to it, together"}
        />
      </div>
    </div>
  );
}

export default Cards;
