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
import TabsChanging from "./components/TabsChanging";
import FetchingAPI from "./components/FetchingAPI";
import RoutingComponent from "./components/RoutingComponent";
import Counter1 from "./components/Counter1";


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
       {/*<AccordionComponent/>*/}
       {/*<TabsChanging/>*/}
       {/*<FetchingAPI/>*/}
      {/* <RoutingComponent/>*/}
      <Counter1/>
       
    </div>
  );
};

export default App;
