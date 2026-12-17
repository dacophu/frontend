import React from "react";

const B = (props) => {
	let data = props.data;
	console.log(data);
	const renderData = () => {
		return data.map((value, index) => {
			return (
				<li key={index}>
					<p>-ID:{value.id}</p>
					<p>-Name:{value.name}</p>
					<p>-Username:{value.username}</p>
					<p>-Email:{value.email}</p>
					<p>-Address:</p>
					<ul>
						<li>+Street:{value.address.street}</li>
						<li>+Suite:{value.address.suite}</li>
					</ul>
					<p>-Phone:{value.phone}</p>
					<p>-Website:{value.website}</p>
					<p>-Company:</p>
					<ul>
						<li>+name:{value.company.name}</li>
						<li>+catchPhrase:{value.company.catchPhrase}</li>
					</ul>
				</li>
			);
		});
	};
	return <ul>{renderData()}</ul>;
};

export default B;
