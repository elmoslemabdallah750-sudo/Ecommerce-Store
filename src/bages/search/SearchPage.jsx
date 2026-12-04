import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { MdSearchOff } from "react-icons/md";
import CategoryLoading from "../../componant/loading/CategoryLoading";
import CategoryProducts from "../category/CategoryProducts";
import "./searchpage.css";

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const query = (searchParams.get("q") || "").trim();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!query) {
      setResults([]);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    window.scrollTo(0, 0);

    fetch(
      `https://dummyjson.com/products/search?q=${encodeURIComponent(query)}`,
      { signal: controller.signal }
    )
      .then((res) => res.json())
      .then((data) => {
        setResults(data.products || []);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          console.log(err.message);
          setResults([]);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [query]);

  if (loading) {
    return <CategoryLoading />;
  }

  if (!query || results.length === 0) {
    return (
      <div className="search-empty-state">
        <div className="search-empty-icon-wrap">
          <MdSearchOff />
        </div>
        <h3>No Products Found</h3>
        <p>
          {query ? (
            <>
              We couldn&apos;t find any products matching{" "}
              <strong>&ldquo;{query}&rdquo;</strong>. Try searching with
              different keywords.
            </>
          ) : (
            "Please enter a product name in the search bar to see results."
          )}
        </p>
        <Link to="/" className="search-back-btn">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <CategoryProducts
      title={`Search: ${query} (${results.length})`}
      data={results}
    />
  );
};

export default SearchPage;
