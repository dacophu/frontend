import React, { useState } from "react";

const MultipleInput = () => {
	const [isGoing, setIsGoing] = useState(true);
	const [guest, setGuest] = useState(2);

	const renderList = (e) => {
		if (e.target.type == "checkbox") {
			setIsGoing(e.target.checkbox);
		} else {
			setGuest(e.target.value);
		}
	};
	return (
		<form>
			<label>Is going</label>
			<input
				name="isGoing"
				type="checkbox"
				checked={isGoing}
				onChange={renderList}
			/>
			<label>Guest</label>
			<input name="guest" type="number" value={guest} onChange={renderList} />
		</form>
	);
};

export default MultipleInput;
