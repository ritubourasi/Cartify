import React from "react";
import list from "./Api";
import Cards from "./Cards.jsx";
import "../Style/Style.css";

const Main = () => {
  return (
    <section>
      {list.map((item) => (
        <Cards item={item} />
      ))}
    </section>
  );
};

export default Main;
