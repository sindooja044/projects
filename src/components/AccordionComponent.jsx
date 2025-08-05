import React, { useState } from "react";
const AccordionComponent = () => {
  const [active, setActive] = useState();

  const qns = [
    {
      qn: "What is React?",
      Answer: "React is a library",
    },
    {
      qn: "What is Css",
      Answer: "Css is a Framework",
    },
    {
      qn: "What is HTML",
      Answer: "HTML is a Markup Language",
    },
  ];
  const onQn = (index) => {
    setActive((prevIndex)=>console.log(prevIndex))
    setActive((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <div>
      {qns.map((item, index) => (
        <div key={index}>
          <p onClick={() => onQn(index)}>{item.qn}</p>
          {active === index && <p>{item.Answer}</p>}
        </div>
      ))}
    </div>
  );
};

export default AccordionComponent;
