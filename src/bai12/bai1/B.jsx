import React from "react";

const B = (props) => {
	const xx = props.xx;
	const listItems = xx.map((item) => (
		<li>
			<p>-ID: {item.id}</p>
			<p>-Name: {item.name}</p>
			<p>-Username: {item.username}</p>
			<p>-Email: {item.email}</p>
			-Address:
			<ul>
				<li>+Street: {item.address.street}</li>
				<li>+Suite: {item.address.suite}</li>
			</ul>
			<p>-Phone: {item.phone}</p>
			<p>-Website: {item.website}</p>
			-Company:
			<ul>
				<li>+Name: {item.company.name}</li>
				<li>+catchPhrase: {item.company.catchPhrase}</li>
			</ul>
		</li>
	));
	return <ul>{listItems}</ul>;
};

export default B;
