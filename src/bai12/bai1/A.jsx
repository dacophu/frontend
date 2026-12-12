import React from "react";
import B from "./B";

const A = () => {
	const arr = [
		{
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
		},
		{
			id: 2,
			name: "Nguyen Van B",
			username: "NguyenVanB",
			email: "NguyenVanB@gmail.com",
			address: {
				street: "123 ABC",
				suite: "ABC. 556",
			},
			phone: "0987654321",
			website: "NguyenVanB.com",
			company: {
				name: "company-B",
				catchPhrase: "Proactive didactic contingency",
			},
		},
	];
	return <B xx={arr} />;
};

export default A;
