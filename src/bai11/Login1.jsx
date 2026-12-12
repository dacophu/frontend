import React, { useState } from "react";
import LogoutButton from "./LogoutButton";
import LoginButton from "./LoginButton";

const Login1 = () => {
	const [isToggle, setIsToggle] = useState(false);

	const handleLoginClick = () => {
		setIsToggle(!isToggle);
	};
	const handleLogoutClick = () => {
		setIsToggle(!isToggle);
	};

	const renderButton = () => {
		let button;
		if (isToggle) {
			button = <LogoutButton onClick={handleLogoutClick} />;
		} else {
			button = <LoginButton onClick={handleLoginClick} />;
		}
		return button;
	};
	return <div>{renderButton()}</div>;
};

export default Login1;
