import { FakeStoreHome } from "./fakestore-home";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { FakeStoreProducts } from "./fakestore-products";
import { FakeStoreDetails } from "./fakestore-details";
import { FakeStoreSearch } from "./fakestore-search";
export function FakeStoreIndex() {
  return (
    <div className="container-fluid">
      <BrowserRouter>
        <header className="p-3 bg-light border border-1 d-flex justify-content-between">
          <div>FakeStore</div>
          <div>
            <form className="input-group" action={"/search"}>
              <input
                type="text"
                className="form-control"
                placeholder="Search categories"
                title="ex: Electronics, Jewelery etc.."
                name="search"
              />
              <button className="btn btn-warning bi bi-search"></button>
            </form>
          </div>
          <div>
            <span className="bi bi-cart4 fs-2 text-warning"></span>
          </div>
        </header>
        <section>
          <Routes>
            <Route path="/" element={<FakeStoreHome />}></Route>
            <Route path="products/:category" element={<FakeStoreProducts />}>
              <Route path="details/:id" element={<FakeStoreDetails />}></Route>
            </Route>
            <Route path="/search" element={<FakeStoreSearch />}></Route>
          </Routes>
        </section>
      </BrowserRouter>
    </div>
  );
}
