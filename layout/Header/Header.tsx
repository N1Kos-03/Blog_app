'use client';

import { JSX, useContext } from "react";
import { HeaderProps } from "./Header.props";
import styles from "./Header.module.css";
import { AppContext } from "@/context/app.context";

export const Header = ({ ...props }: HeaderProps): JSX.Element => {
    const { github } = useContext(AppContext);

    return (
        <div className={styles.header} {...props}> 
            <h1 className={styles.logo}>.my_blog</h1>

            <a href={github} target="_blank" rel="noopener noreferrer">
                <img src="/github.svg" alt="Ссылка на гитхаб"/>
            </a>
        </div>
    );
};