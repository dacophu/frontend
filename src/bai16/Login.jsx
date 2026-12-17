import React, { useState } from "react";
import FormError from "../components/FormError";

const Login = () => {
	const [inputs, setInputs] = useState({
		email: "",
		pass: "",
	});

	const [errors, setErrors] = useState({});

	const handleInput = (e) => {
		const name = e.target.name;
		const value = e.target.value;
		setInputs((state) => ({ ...state, [name]: value }));
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		let errors = {};
		let flag = true;

		if (inputs.email == "") {
			errors.email = "Vui long nhap email";
			flag = false;
		}
		if (inputs.pass == "") {
			errors.pass = "Vui long nhap pass";
			flag = false;
		}
		if (!flag) {
			setErrors(errors);
		} else {
			setErrors("");
			let user = JSON.parse(localStorage.getItem("user"));
			console.log(user);
			let message = "";
			if (user.email == inputs.email && user.pass == inputs.pass) {
				message = "Login thanh cong!";
			} else {
				message = "Email hoac pass khong chinh xac!";
			}
			errors.message = message;
			setErrors(errors);
		}
	};
	return (
		<div className="login-form">
			<FormError errors={errors} />
			<form action="" onSubmit={handleSubmit}>
				<input
					type="email"
					placeholder="Email"
					name="email"
					onChange={handleInput}
				/>
				<input
					type="password"
					placeholder="Password"
					name="pass"
					onChange={handleInput}
				/>

				<button type="Submit">Submit</button>
			</form>
		</div>
	);
};

export default Login;
