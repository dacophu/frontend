import React from "react";
const HamTrue = () => {
	return <div>Greeting true</div>;
};

const HamFalse = () => {
	return <div>Greeting false</div>;
};

const Greeting = (props) => {
	if (props.xx) {
		return <HamTrue />;
	}
	return <HamFalse />;
};

export default Greeting;
