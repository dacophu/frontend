import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import Home from "./components/Home";
import Account from "./components/Account";
import Login from "./components/Login";
import Cart from "./components/Cart";
import Vdu1 from "./bai11/Vdu1";
import Vdu2 from "./bai11/Vdu2";
import Login1 from "./bai11/Login1";
import Login2 from "./bai11/Login2";
import A1 from "./bai12/bai1/A";
import A2 from "./bai12/bai2/A";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
	<React.StrictMode>
		<BrowserRouter>
			<App>
				<Routes>
					<Route index path="/" element={<Home />} />
					<Route path="/account" element={<Account />} />
					<Route path="/login" element={<Login />} />
					<Route path="/cart" element={<Cart />} />
					<Route path="/bai11_1" element={<Vdu1 />} />
					<Route path="/bai11_2" element={<Vdu2 />} />
					<Route path="/bai11_login1" element={<Login1 />} />
					<Route path="/bai11_login2" element={<Login2 />} />
					<Route path="/bai12_bai1_A" element={<A1 />} />
					<Route path="/bai12_bai2_A" element={<A2 />} />
				</Routes>
			</App>
		</BrowserRouter>
	</React.StrictMode>,
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
