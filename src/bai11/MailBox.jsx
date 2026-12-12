import React from "react";

const MailBox = (props) => {
	return (
		<div>
			<h1>Hello!</h1>
			{props.xx.length && <h2>You have {props.xx.length} unread messages</h2>}
		</div>
	);
};

export default MailBox;
