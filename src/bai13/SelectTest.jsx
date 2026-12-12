import React from "react";
import { useState } from "react";

const SelectTest = () => {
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
				<select multiple={true} value={getInput} onChange={handleInput}>
					<option value="">Vui long chon</option>
					<option value="1">female</option>
					<option value="2">male</option>
				</select>
				<p>Selected: {getInput}</p>
				<p>{errE}</p>
				<button type="Submit">Submit</button>
			</form>
		</div>
	);
};

export default SelectTest;
