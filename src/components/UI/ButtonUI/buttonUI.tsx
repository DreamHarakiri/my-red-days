import styles from './button.module.css';

interface ButtonUIProps {
    variant?: 'primary' | 'secondary';
    label: string;
    onClick?: () => void;
}

export const ButtonUI = ({ variant = 'primary', label, onClick }: ButtonUIProps) => {
    return (
        <button
            className={`${styles.button} ${variant === 'secondary' ? styles.secondary : styles.primary}`}
            onClick={onClick}
        >
            {label}
        </button>
    );
};
