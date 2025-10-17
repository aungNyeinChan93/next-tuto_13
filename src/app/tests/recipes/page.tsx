import { getTestData } from "@/utils/file";
import React, { Suspense, use } from "react";

export interface Recipe {
  id: number;
  name: string;
  ingredients: string[];
  image: string;
  userId: number;
}

export async function getAllRecipes(): Promise<Recipe[]> {
  const { recipes } = await fetch(`https://dummyjson.com/recipes`).then((res) =>
    res.json()
  );
  return recipes;
}

// recipe page
const RecipesPage = async () => {
  const recipePromise = getAllRecipes();

  const txt = await getTestData();
  console.log({ txt });

  return (
    <React.Fragment>
      <main className="w-full min-h-screen ">
        <Suspense fallback={"loading ... "}>
          <RecipeLists recipesPromise={recipePromise} />
        </Suspense>
      </main>
    </React.Fragment>
  );
};

export default RecipesPage;

// recipe lists
export function RecipeLists({
  recipesPromise,
}: {
  recipesPromise: Promise<Recipe[]>;
}) {
  const recipes = use(recipesPromise);
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        {recipes &&
          recipes?.map((recipe) => <RecipeCard key={recipe.id} {...recipe} />)}
      </div>
    </>
  );
}

// recipe card
export async function RecipeCard({
  image,
  id,
  name,
  ingredients,
  userId,
}: {
  image: string;
  id: number;
  name: string;
  ingredients: string[];
  userId: number;
}) {
  return (
    <>
      <a href="#" className="group relative block overflow-hidden">
        <button className="absolute end-4 top-4 z-10 rounded-full bg-white p-1.5 text-gray-900 transition hover:text-gray-900/75">
          <span className="sr-only">Wishlist</span>

          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="size-4"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
            />
          </svg>
        </button>

        <img
          src={
            image ??
            "https://images.unsplash.com/photo-1628202926206-c63a34b1618f?q=80&w=2574&auto=format&fit=crop"
          }
          alt=""
          className="h-64 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-72"
        />

        <div className="relative border border-gray-100 bg-white p-6">
          <p className="text-gray-700">
            ${userId}
            {/* <span className="text-gray-400 line-through">{userId}</span> */}
          </p>

          <h3 className="mt-1.5 text-lg font-medium text-gray-900">{name}</h3>

          <ul className="mt-1.5 line-clamp-3 text-gray-700">
            {ingredients?.map((i) => (
              <li className="text-red-500">{i}</li>
            ))}
          </ul>

          <form className="mt-4 flex gap-4">
            <button className="block w-full rounded-sm bg-gray-100 px-4 py-3 text-sm font-medium text-gray-900 transition hover:scale-105">
              Add to Cart
            </button>

            <button
              type="button"
              className="block w-full rounded-sm bg-gray-900 px-4 py-3 text-sm font-medium text-white transition hover:scale-105"
            >
              Buy Now
            </button>
          </form>
        </div>
      </a>
    </>
  );
}
