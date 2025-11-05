import { useState, useEffect } from 'react';
import Card from '../../components/Card';
import Button from '../../components/Button';
import styles from './Home.module.css';


const mockCardData = [
  {
    id: 1,
    title: 'Blush Too Faced',
    value: 'R$144,90',
    description: '15% de desconto'
  },
  {
    id: 2,
    title: 'Máscara LOréal Pro Longer',
    value: 'R$111,90',
    description: '10% de desconto'
  },
  {
    id: 3,
    title: 'Perfume Dior Forever And Ever',
    value: 'R$579,90',
    description: '30% de desconto'
  },
  {
    id: 4,
    title: 'Máscara Kérastase Résistance',
    value: 'R$167,90',
    description: '10% de desconto'
  }
];

const Home = ({ user, onLogout }) => {

  const [cards, setCards] = useState([]);
  const [isLoading, setIsLoading] = useState(true);


  useEffect(() => {
  
    const loadData = async () => {
      setIsLoading(true);
      
      
      setTimeout(() => {
        setCards(mockCardData);
        setIsLoading(false);
      }, 1000);
    };

    loadData();
  }, []);

  return (
    <div className={styles.homeContainer}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <h1 className={styles.welcomeTitle}>
            Olá, {'querido(a)'}! 🛍️💄

          </h1>
          <p className={styles.welcomeSubtitle}>
            Venha comprar nossos cosméticos
          </p>
        </div>
        <Button variant="secondary" onClick={onLogout}>
          Sair
        </Button>
      </header>

      <main className={styles.mainContent}>
        {isLoading ? (
          <div className={styles.loading}>
            <p>Carregando produtos...</p>
          </div>
        ) : (
          <div className={styles.cardsGrid}>
            {cards.map(card => (
              <Card
                key={card.id}
                title={card.title}
                value={card.value}
                description={card.description}
                variant={card.variant}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Home;