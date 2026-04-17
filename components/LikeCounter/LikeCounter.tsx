import { JSX } from "react";
import styles from "./LikeCounter.module.css";

interface LikeCounterProps {
  count: number;
}

export const LikeCounter = ({ count }: LikeCounterProps): JSX.Element => {
  return (
    <div className={styles.counter}>
      {count} <img src="/like.svg" alt="лайк" /> 
    </div>
  );
};