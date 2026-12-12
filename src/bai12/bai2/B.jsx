import React from "react";

const B = (props) => {
	const xx = props.xx;
	return (
		<div>
			<p>-ID: {xx.id}</p>
			<p>-Name: {xx.name}</p>
			<p>-Username: {xx.username}</p>
			<p>-Email: {xx.email}</p>
			-Address:
			<ul>
				<li>+Street: {xx.address.street}</li>
				<li>+Suite: {xx.address.suite}</li>
			</ul>
			<p>-Phone: {xx.phone}</p>
			<p>-Website: {xx.website}</p>
			-Company:
			<ul>
				<li>+Name: {xx.company.name}</li>
				<li>+catchPhrase: {xx.company.catchPhrase}</li>
			</ul>
		</div>
	);
};

export default B;
