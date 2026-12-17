import React, { useEffect, useState } from "react";
import axios from "axios";
import B from "./B";

const A = () => {
	const [data, setData] = useState([]);
	useEffect(() => {
		fetchData();
	}, []);

	const fetchData = async () => {
		const response = await axios.get(
			"http://jsonplaceholder.typicode.com/users",
		);
		setData(response.data);
	};

	return <B data={data} />;
};

export default A;
