import React, { useState } from "react";
import FormError from "../components/FormError";

const SelectGender = (props) => {
	const arr = [
		{ id: "", name: "Vui long chon" },
		{ id: "1", name: "Male" },
		{ id: "2", name: "Female" },
	];
	const renderOption = () => {
		return arr.map((value) => {
			return <option value={value.id}>{value.name}</option>;
		});
	};

	return (
		<select onChange={props.onChange} name="gender">
			{renderOption()}
		</select>
	);
};

const Register = () => {
	const [inputs, setInputs] = useState({
		email: "",
		pass: "",
		gender: "",
	});
	const [avatar, setAvatar] = useState("");

	const [errors, setErrors] = useState({});

	const handleInput = (e) => {
		const name = e.target.name;
		const value = e.target.value;
		setInputs((state) => ({ ...state, [name]: value }));
	};

	const handleFile = (e) => {
		setAvatar(e.target.files);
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
		if (avatar == "") {
			errors.avatar = "Vui long chon avatar";
			flag = false;
		} else {
			const type = avatar[0].type.split("/");

			const imgArr = ["png", "jpg", "jpeg", "PNG", "JPG"];
			if (type[0] != "image") {
				errors.avatar = "File upload phai la hinh anh";
				flag = false;
			} else if (!imgArr.includes(type[1])) {
				errors.avatar =
					"Hinh phai co dinh dang nhu sau:png, jpg, jpeg, PNG, JPG";
				flag = false;
			} else if (avatar[0].size > 1024 * 1024) {
				errors.avatar = "Hinh anh khong duoc lon hon 1mb";
				flag = false;
			}
		}
		if (inputs.gender == "") {
			errors.gender = "Vui long chon gender";
			flag = false;
		}

		if (!flag) {
			setErrors(errors);
		} else {
			setErrors("");
			const user = {
				email: inputs.email,
				pass: inputs.pass,
			};
			localStorage.setItem("user", JSON.stringify(user));
		}
	};

	return (
		<div className="signup-form">
			<FormError errors={errors} />
			<form action="" onSubmit={handleSubmit} encType="multipart/form-data">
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
				<input
					type="file"
					placeholder="avatar"
					name="avatar"
					onChange={handleFile}
				/>
				<SelectGender onChange={handleInput} />
				<button type="Submit">Submit</button>
			</form>
		</div>
	);
};

export default Register;
