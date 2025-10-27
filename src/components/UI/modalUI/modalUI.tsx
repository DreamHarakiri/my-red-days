import styles from './modal.module.css';

interface ModalUIProps {
    title: string;
    content: string;
    onClose: () => void;
}

export const ModalUI = ({ title, content, onClose }: ModalUIProps) => {
    return (
        <div className={styles.overlay}>
            <div className={styles.modal}>
                <h2 className={styles.title}>{title}</h2>
                <p className={styles.content}>{content}</p>
                <button className={styles.closeButton} onClick={onClose}>Закрыть</button>
            </div>
        </div>
    );
};
