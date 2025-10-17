import React, { use } from "react";
import { threadId } from "worker_threads";

interface Post {
  id: number | string;
  title: string;
  body: string;
  userId: number | string;
}

export async function getAllPosts(): Promise<Array<Post>> {
  const response = await fetch(`https://dummyjson.com/posts`);
  if (!response.ok) {
    throw new Error("post fetching fail");
  }
  const { posts } = await response.json();
  return posts;
}

const PostsPage = () => {
  //   const posts = await getAllPosts();
  const posts = use(getAllPosts());
  return (
    <React.Fragment>
      <main className="container mx-auto  bg-red-50 min-h-screen">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 ">
          {posts &&
            posts.map((p) => (
              <div key={p.id} className="p-2 bg-cyan-400 rounded-2xl my-2">
                <h3 className="text-xl text-white/80">{p.title}</h3>
                <p>{p.body}</p>
              </div>
            ))}
        </div>
      </main>
    </React.Fragment>
  );
};

export default PostsPage;
