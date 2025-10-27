import styles from './input.module.css';

interface InputUIProps {
    label: string;
    placeholder?: string;
    value?: string;
    onChange: (val: string) => void;
}

export const InputUI = ({ label, placeholder, value, onChange }: InputUIProps) => {
    return (
        <div className={styles.inputGroup}>
            <label className={styles.label}>{label}</label>
            <input
                className={styles.input}
                placeholder={placeholder}
                value={value}
                onChange={(e) => onChange(e.target.value)}
            />
        </div>
    );
};
