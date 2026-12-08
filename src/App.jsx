
import { BrowserRouter as Router } from "react-router-dom";
import Header from "./Components/Header/header";
import WebRoutes from "./WebRoutes/webroutes";

function App() {
  return (
    <Router>
      <Header/>
      <WebRoutes />
    </Router>
  );
}

export default App;
