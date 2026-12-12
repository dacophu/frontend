import React from "react";
import { useState } from "react";

const TextareaTest = () => {
	const [getContent, setContent] = useState("");
	const [errE, setErrE] = useState("");

	const handleContent = (e) => {
		setContent(e.target.value);
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		if (getContent == "") {
			setErrE("Nhap content");
		} else {
			setErrE("");
		}
	};
	return (
		<div>
			<form onSubmit={handleSubmit}>
				<textarea type="text" onChange={handleContent}>
					{getContent}
				</textarea>
				<p>{errE}</p>
				<button type="Submit">Submit</button>
			</form>
		</div>
	);
};

export default TextareaTest;
