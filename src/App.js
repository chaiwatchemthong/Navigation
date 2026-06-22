import { BrowserRouter as Router, Switch, Route } from "react-router-dom";

import Home from "./components/page/Home";
import Member from "./components/page/Member";
import Navigation from "./components/Navigation";


function App() {

  return (

    <Router>

      <Navigation />

      <Switch>

        <Route exact path="/" component={Home}/>

        <Route path="/member" component={Member}/>

      </Switch>


    </Router>

  );
}


export default App;