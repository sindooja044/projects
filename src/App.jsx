import React, { useState } from "react";
import Counter from "./components/counter";

import Todo1 from "./components/Todo1";
import Component from "./components/Component";
import ShowToggle from "./components/showToggle";
import ControlledForm from "./components/ControlledForm";
import RenderingList from "./components/RenderingList";
import FilteringProducts from "./components/FilteringProducts";
import CategoryFilter from "./components/CategoryFilter";
import CategoryFilterBasedonSelection from "./components/CategoryFilterBasedonSelection";
import ChangeTheme from "./components/ChangeTheme";
import AccordionComponent from "./components/AccordionComponent";

const App = () => {
  const [theme, setTheme] = useState(true);
  return (
    <div>
      {/* <Counter/>*/}

      {/*<Component/>*/}
      {/*<Todo1/>*/}
      {/*<ShowToggle />*/}
      {/* <ControlledForm/>*/}
      {/* <RenderingList/>*/}
      {/*<FilteringProducts/>*/}
      {/* <CategoryFilter/>*/}
      {/*<CategoryFilterBasedonSelection/>*/}
      {/*<ChangeTheme theme={theme} setTheme={setTheme}/>*/}
      <AccordionComponent/>
    </div>
  );
};

export default App;
