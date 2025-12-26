import React from "react";
import { useLocation } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { BASE_URL } from "../utils/config";
import TourCard from "../shared/TourCard";

const SearchResultList = () => {
  const { search } = useLocation();

  const query = new URLSearchParams(search);
  const city = query.get("city");
  const distance = query.get("distance");
  const maxGroupSize = query.get("maxGroupSize");

  const { data: tours, loading, error } = useFetch(
  `${BASE_URL}/tours/search/getTourBySearch?city=${city}&distance=${distance}&maxGroupSize=${maxGroupSize}`
);


  return (
    <div className="search-result-list container mt-5">
      {loading && <h4>Loading...</h4>}
      {error && <h4>Error loading data</h4>}

      {tours?.length === 0 ? (
        <h4>No tours found</h4>
      ) : (
        tours?.map((tour) => <TourCard key={tour._id} tour={tour} />)
      )}
    </div>
  );
};

export default SearchResultList;
