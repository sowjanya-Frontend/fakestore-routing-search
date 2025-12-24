import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import axios from "axios";

export function FakeStoreSearch() {
  const [seachParam] = useSearchParams();

  const [products, setProducts] = useState([
    {
      id: null,
      title: null,
      category: null,
      price: 0,
      image: null,
      description: null,
      rating: { rate: 0, count: 0 },
    },
  ]);

  useEffect(() => {
    axios
      .get(
        `http://fakestoreapi.com/products/category/${seachParam.get("search")}`
      )
      .then((response) => setProducts(response.data));
  }, []);
  return (
    <div>
      <h4>FakeStore Search Details</h4>
      <div className="d-flex flex-wrap text-start">
        {products?.map((product) => (
          <div key={product.id} className="card m-2" style={{ width: "200px" }}>
            <img src={product.image} className="card-img-top" height="100" />
            <div className="card-footer">
              <Link
                className="btn btn-warning w-100"
                to={`details/${product.id}`}
              >
                Details
              </Link>
            </div>
          </div>
        ))}
      </div>

      <Link to="/">Back to Home</Link>
    </div>
  );
}
