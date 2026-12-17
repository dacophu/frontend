import React from "react";

const B = (props) => {
	let data = props.data;

	return (
		<div>
			<p>-ID:{data.id}</p>
			<p>-Name:{data.name}</p>
			<p>-Username:{data.username}</p>
			<p>-Email:{data.email}</p>
			<p>-Address:</p>
			<ul>
				<li>+Street:{data.address.street}</li>
				<li>+Suite:{data.address.suite}</li>
			</ul>
			<p>-Phone:{data.phone}</p>
			<p>-Website:{data.website}</p>
			<p>-Company:</p>
			<ul>
				<li>+name:{data.company.name}</li>
				<li>+catchPhrase:{data.company.catchPhrase}</li>
			</ul>
		</div>
	);
};

export default B;
