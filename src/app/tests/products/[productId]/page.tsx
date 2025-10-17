import axios from "axios";
import React from "react";
import { Product } from "../page";
import Link from "next/link";

export async function getProductById(id: string | number): Promise<Product> {
  const { data: product } = await axios.get(
    `https://dummyjson.com/products/${id}`
  );
  return product;
}

const DetailProducts = async ({
  params,
}: {
  params: Promise<{ productId: string }>;
}) => {
  const { productId } = await params;
  const product = await getProductById(productId);
  return (
    <React.Fragment>
      <main className="w-full min-h-screen flex justify-center items-center">
        <ProductCard product={product} />
      </main>
    </React.Fragment>
  );
};

export default DetailProducts;

export async function ProductCard({ product }: { product: Product }) {
  return (
    <>
      <div className="card w-full max-w-xl">
        <a
          href="#"
          className="relative block rounded-tr-3xl border border-gray-100"
        >
          <span className="absolute -top-px -right-px rounded-tr-3xl rounded-bl-3xl bg-rose-600 px-6 py-4 font-medium tracking-widest text-white uppercase">
            {product?.category}
          </span>

          <img
            src={
              product?.thumbnail ??
              "https://images.unsplash.com/photo-1485955900006-10f4d324d411?q=80&w=2672&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            }
            alt=""
            className="h-80 w-full rounded-tr-3xl object-cover"
          />

          <div className="p-4 text-center">
            <strong className="text-xl font-medium text-gray-900">
              {" "}
              {product?.title}
            </strong>

            <p className="mt-2 text-pretty text-gray-700"></p>

            <p className="text-base line-clamp-loose tracking-widest font-light">
              {product?.description}
            </p>

            <Link
              href={"/tests/products"}
              className="mt-4 block rounded-md border border-indigo-900 bg-indigo-900 px-5 py-3 text-sm font-medium tracking-widest text-white uppercase transition-colors hover:bg-white hover:text-indigo-900"
            >
              Go Products
            </Link>
          </div>
        </a>
      </div>
    </>
  );
}
