import React, { useEffect, useState } from "react";
import axios from "axios";
import B from "./B";

const A = () => {
	const [data, setData] = useState([]);
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		fetchData();
	}, []);

	const fetchData = async () => {
		const response = await axios.get(
			"http://jsonplaceholder.typicode.com/users",
		);
		let data = response.data;
		setData(data[0]);
		setIsLoading(false);
	};

	return <div>{isLoading ? "isLoading" : <B data={data} />}</div>;
};

export default A;
