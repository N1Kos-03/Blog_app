"use client";

import { LikeCounter } from "../LikeCounter/LikeCounter";
import styles from "./PostMeta.module.css";

export const PostMeta = ({ likes }: { likes: number }) => {
  return (
    <div className={styles.meta}>
        <span>Front-end</span>
        <span>•</span>
        <span>1 месяц назад</span>
        <span>•</span>
        <span>3 минуты</span>
        <span>•</span>

        <LikeCounter count={likes} />
      </div>
  );
};