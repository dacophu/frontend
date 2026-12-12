import React, { useState } from "react";
import Greeting from "./Greeting";

export default function Vdu1() {
	const [greeting, setGreeting] = useState(true);
	const toggleGreeting = () => {
		setGreeting(!greeting);
	};
	return (
		<div>
			<Greeting xx={greeting} />
			<button onClick={toggleGreeting}>Click</button>
		</div>
	);
}
