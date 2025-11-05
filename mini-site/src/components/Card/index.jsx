import styles from './Card.module.css'

const Card = ({
    title,
    value,
    description,
    variant = 'default'
}) => {
    return (
        <div className= {`${styles.card} ${styles[variant]}`}>
            <div className= {styles.cardHeader}>
                <h3 className={styles.cardTitle}>{title}</h3>
            </div>

            <div className={styles.cardValue}>{value}</div>
            {description && (
                <p className={styles.cardDescription}>{description}</p>
            )}
        </div>
    );
};

export default Card;