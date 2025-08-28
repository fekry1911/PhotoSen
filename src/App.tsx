import Footer from "./component/sharedComponent/footer";
import NavBar from "./component/sharedComponent/navBar";
import AboutPage from "./pages/aboutPage";
import ContactPage from "./pages/contactPage";
import MainPage from "./pages/mainPage";
import { BrowserRouter, Switch, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <div style={{ backgroundColor: "#000000", color: "#ffffff" }}>
        <NavBar />
        <Switch>
          <Route exact path="/" component={MainPage} />
          <Route path="/about" component={AboutPage} />
          <Route path="/contact" component={ContactPage} />
        </Switch>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
