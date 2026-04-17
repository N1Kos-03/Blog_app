"use client";

import { useState } from "react";
import { LikeButton } from "@/components/LikeButton/LikeButton";
import { PostMeta } from "@/components/PostMeta/PostMeta";
import styles from "./PostPageClient.module.css";

interface Post {
  id: number;
  title: string;
  body: string;
}

interface PostPageClientProps {
  post: Post;
}

export const PostPageClient = ({ post }: PostPageClientProps) => {
  const [likes, setLikes] = useState(4);
  const [isLiked, setIsLiked] = useState(false);

  const handleClick = () => {
    const newLiked = !isLiked;
    const newLikes = newLiked ? likes + 1 : likes - 1;

    setIsLiked(newLiked);
    setLikes(newLikes);
  };

  return (
    <div className={styles.wrapper}>
      <h1>{post.title}</h1>

      <PostMeta likes={likes} />

      <img className={styles.img} src="/card.svg" alt="card" />

      <div className={styles.content} dangerouslySetInnerHTML={{ __html: post.body }} />

      <div className={styles.like}>
        Понравилось? Жми
        <LikeButton isLiked={isLiked} onClick={handleClick} />
      </div>
    </div>
  );
};