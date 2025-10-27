import styles from './card.module.css';

interface CardUIProps {
    children: React.ReactNode;
}

export const CardUI = ({ children }: CardUIProps) => {
    return <div className={styles.card}>{children}</div>;
};
