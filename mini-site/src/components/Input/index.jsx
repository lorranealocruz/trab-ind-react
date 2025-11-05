import styles from './Input.module.css'

const input = ({
    label,
    type = 'text',
    value,
    onChange,
    placeholder,
    error
}) => {
    return(
        <div className= {styles.inputContainer}>
            {label && <label className={styles.label}>{label}</label>}
            <input
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className={`${styles.input} ${error ? styles.error : ''}`}

            /> 
            {error && <span className={styles.errorMessage}>{error}</span>}         
        </div>
    );
};