import "./App.css";
import Header from "./components/layout/Header";
import SideBar from "./components/layout/SideBar";
import Content from "./components/layout/Content";
import Footer from "./components/layout/Footer";
import Demo from "./Test";

function App(props) {
	return (
		<>
			<Header />
			{props.children}
			<Footer />
		</>
	);
}

export default App;
