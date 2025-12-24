import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export function FakeStoreHome() {
  const [categories, setCategories] = useState(null);
  function LoadCategories() {
    axios("http://fakestoreapi.com/products/categories").then((response) => {
      setCategories(response.data);
    });
  }

  useEffect(() => {
    LoadCategories();
  }, []);

  return (
    <div className="container-fluid">
      <h4>FakeStore Home</h4>
      <ul className="list-group w-25">
        {categories?.map((category) => (
          <li
            key={category}
            className="my-1 list-group-item-primary list-group-item"
          >
            <Link className="text-decoration-none" to={`/products/${category}`}>
              {category.toUpperCase()}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
