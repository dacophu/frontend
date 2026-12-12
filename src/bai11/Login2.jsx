import React, { useState } from "react";

const Warning = (props) => {
	if (!props.warning) {
		return <div>{props.children}</div>;
	}

	return <div>Warning! {props.children}</div>;
};
const Login2 = () => {
	const [showWarning, setShowWarning] = useState(true);

	const handleToggleClick = () => {
		setShowWarning(!showWarning);
	};
	return (
		<div>
			<Warning warning={showWarning}>
				<button onClick={handleToggleClick}>
					{showWarning ? "Hide" : "Show"}
				</button>
			</Warning>
		</div>
	);
};

export default Login2;
