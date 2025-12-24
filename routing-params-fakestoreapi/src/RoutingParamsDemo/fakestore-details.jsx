import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
export function FakeStoreDetails() {
  let params = useParams();

  const [productDetails, setProductDetails] = useState([{}]);

  function LoadProductDetails() {
    axios
      .get(`http://fakestoreapi.com/products/${params.id}`)
      .then((response) => setProductDetails(response.data));
  }

  useEffect(() => {
    LoadProductDetails();
  }, [params.id]);
  return (
    <div className="container-fluid text-start">
      <h3>FakeStore Product Details</h3>
      <img src={productDetails.image} width="160px" height="150px" />
      <dl>
        <dt>Title</dt>
        <dd>{productDetails.title}</dd>
        <dt>Price</dt>
        <dd>{productDetails.price}</dd>
        <dt>Rating</dt>
        <dd>
          {productDetails?.rating?.rate}
          <span className="bi bi-star-fill text-success"></span>
        </dd>
      </dl>
      <Link to={`/products/${productDetails.category}`}>Back to Products</Link>
    </div>
  );
}
