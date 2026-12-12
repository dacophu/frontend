import React from "react";
import B from "./B";
const A = () => {
	const obj = {
		id: 1,
		name: "Nguyen Van A",
		username: "NguyenVanA",
		email: "NguyenVanA@gmail.com",
		address: {
			street: "Kulas Light",
			suite: "Apt. 556",
		},
		phone: "0123456789",
		website: "NguyenVanA.com",
		company: {
			name: "company-A",
			catchPhrase: "Multi layer client server neural net",
		},
	};
	return <B xx={obj} />;
};

export default A;
