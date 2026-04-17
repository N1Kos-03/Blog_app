"use client";

import { useState } from "react";
import { LikeButton } from "@/components/LikeButton/LikeButton";
import { LikeCounter } from "@/components/LikeCounter/LikeCounter";
import styles from "./PostLikes.module.css";

interface PostLikesProps {
  postId: number;
  initialLikes: number;
}

export const PostLikes = ({ postId, initialLikes }: PostLikesProps) => {
  const [likes, setLikes] = useState(initialLikes);
  const [isLiked, setIsLiked] = useState(false);

  const handleClick = async () => {
    const newLiked = !isLiked;
    const newLikes = newLiked ? likes + 1 : likes - 1;

    setIsLiked(newLiked);
    setLikes(newLikes);

    try {
      await fetch(
        `https://jsonplaceholder.typicode.com/posts/${postId}`,
        {
          method: "PATCH",
          body: JSON.stringify({ likes: newLikes }),
          headers: {
            "Content-type": "application/json; charset=UTF-8",
          },
        }
      );
    } catch (e) {
      console.error("Ошибка PATCH", e);
    }
  };

  return (
    <div className={styles.wrapper}>

      <LikeCounter count={likes} />
    </div>
  );
};