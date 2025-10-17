import axios from "axios";
import Link from "next/link";
import React from "react";

export type Product = {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  thumbnail: string;
};

export async function getAllProducts(): Promise<Array<Product>> {
  const {
    data: { products },
  } = await axios.get(`https://dummyjson.com/products`);
  return products;
}

const ProductsPage = async () => {
  const products = await getAllProducts();
  return (
    <React.Fragment>
      <main>
        {/* <pre>{JSON.stringify(products, null, 2)}</pre> */}
        <ProdcuctLists products={products} />
      </main>
    </React.Fragment>
  );
};

export default ProductsPage;

export async function ProdcuctLists({ products }: { products: Product[] }) {
  return (
    <>
      <div className="products">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 px-5 mt-9">
          {products?.map((product) => (
            <Link
              href={`/tests/products/${product?.id}`}
              key={product.id}
              className="text-cyan-600 text-2xl border border-red-500 my-2 rounded-2xl p-2"
            >
              {product.title}
              <p className="w-60 h-60 mx-auto">
                <img
                  src={product?.thumbnail}
                  className=" object-contain"
                  alt=""
                />
              </p>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
