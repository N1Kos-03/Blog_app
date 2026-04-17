"use client";

import { JSX, useState } from "react";
import styles from "./LikeButton.module.css";

interface LikeButtonProps {
  isLiked: boolean;
  onClick: () => void;
}

export const LikeButton = ({
  isLiked,
  onClick,
}: LikeButtonProps): JSX.Element => {
  return (
    <button
      className={`${styles.like} ${isLiked ? styles.active : ""}`}
      onClick={onClick}
      aria-pressed={isLiked}
    >
      <img
        src={isLiked ? "/like-active.svg" : "/like.svg"}
        alt="like"
      />
    </button>
  );
};