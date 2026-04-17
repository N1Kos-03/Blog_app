export const dynamic = "force-dynamic";

import styles from "./page.module.css";
import { PostPageClient } from "@/components/PostPageClient/PostPageClient";

interface Post {
  id: number;
  title: string;
  body: string;
}

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}


async function getPost(id: string): Promise<Post> {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`,
    { cache: "no-store" }
  );

  if (!res.ok) {
    console.log("STATUS:", res.status);
    throw new Error("Failed to fetch post");
  }

  return res.json();
}

export default async function PostPage({ params }: PageProps) {
  const { id } = await params; 

  const post = await getPost(id);

  return (
    <div className={styles.wrapper}>
      <PostPageClient post={post} />
    </div>
  );
}