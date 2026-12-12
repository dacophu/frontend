import React from "react";
import { useState } from "react";

const InputTest = () => {
	const [getInput, setInput] = useState("");
	const [errE, setErrE] = useState("");

	const handleInput = (e) => {
		setInput(e.target.value);
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		if (getInput == "") {
			setErrE("Nhap Input");
		} else {
			setErrE("");
		}
	};
	return (
		<div>
			<form onSubmit={handleSubmit}>
				<input type="text" value={getInput} onChange={handleInput} />
				<p>{errE}</p>
				<button type="Submit">Submit</button>
			</form>
		</div>
	);
};

export default InputTest;
