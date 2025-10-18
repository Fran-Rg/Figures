import React, { useState } from 'react';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonButton,
  IonGrid,
  IonRow,
  IonCol,
  IonFooter,
  IonLabel,
  IonCard,
  IonCardContent,
  IonIcon
} from '@ionic/react';
import { trashBinOutline, addOutline, removeOutline } from 'ionicons/icons';
import './GamePage.css';

interface DiceWithId {
  id: number;
  value: number;
}

const GamePage: React.FC = () => {
  const [rolledDice, setRolledDice] = useState<DiceWithId[]>([]);
  const [bonus, setBonus] = useState<number>(0);
  const maxDice = 5;
  const [nextId, setNextId] = useState<number>(1);

  const handleDiceRoll = (value: number) => {
    if (rolledDice.length >= maxDice) return;

    const newDice = [...rolledDice, { id: nextId, value }].sort((a, b) => a.value - b.value);
    setRolledDice(newDice);
    setNextId(nextId + 1);
  };

  const removeDice = (id: number) => {
    const newDice = rolledDice.filter(d => d.id !== id);
    setRolledDice(newDice);
  };

  const clearAll = () => {
    setRolledDice([]);
    setBonus(0);
    setNextId(1);
  };

  const adjustBonus = (amount: number) => {
    setBonus(bonus + amount);
  };

  const diceSum = rolledDice.reduce((sum, dice) => sum + dice.value, 0);
  const totalSum = diceSum + bonus;

  return (
    <IonPage>
      <IonHeader className="compact-header">
        <IonToolbar color="primary">
          <IonTitle>Figures</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="compact-content">
        {/* Dice selection buttons */}
        <IonCard className="compact-card">
          <IonCardContent className="compact-card-content">
            <IonLabel className="section-title">Select Figures:</IonLabel>
            <div className="max-warning-container">
              {rolledDice.length >= maxDice && (
                <IonLabel color="danger" className="max-warning">
                  Maximum of 5 figures reached
                </IonLabel>
              )}
            </div>
            <IonGrid className="compact-grid">
              <IonRow className="ion-justify-content-center">
                {[1, 2, 3, 4, 5].map((value) => (
                  <IonCol key={value} size="2">
                    <IonButton
                      expand="block"
                      onClick={() => handleDiceRoll(value)}
                      disabled={rolledDice.length >= maxDice}
                      className="dice-button compact-button"
                    >
                      {value}
                    </IonButton>
                  </IonCol>
                ))}
              </IonRow>
              <IonRow className="ion-justify-content-center">
                {[6, 7, 8, 9, 10].map((value) => (
                  <IonCol key={value} size="2">
                    <IonButton
                      expand="block"
                      onClick={() => handleDiceRoll(value)}
                      disabled={rolledDice.length >= maxDice}
                      className="dice-button compact-button"
                    >
                      {value}
                    </IonButton>
                  </IonCol>
                ))}
              </IonRow>
            </IonGrid>
          </IonCardContent>
        </IonCard>

        {/* Display rolled dice using IonGrid */}
        <IonCard className="compact-card">
          <IonCardContent className="compact-card-content">
            <IonLabel className="section-title">Selected Figures:</IonLabel>
            <div className="dice-display-container">
              <IonGrid className="dice-grid">
                <IonRow className="ion-justify-content-center" style={{ minHeight: '62px' }}>
                  {rolledDice.length > 0 ? (
                    rolledDice.map((dice) => (
                      <IonCol key={dice.id} size="2">
                        <IonButton
                          fill="solid"
                          color="medium"
                          className="dice-square"
                          onClick={() => removeDice(dice.id)}
                        >
                          {dice.value}
                        </IonButton>
                      </IonCol>
                    ))
                  ) : (
                    <IonCol size="12">
                      <p className="empty-message">No figures selected yet</p>
                    </IonCol>
                  )}
                </IonRow>
              </IonGrid>
            </div>
          </IonCardContent>
        </IonCard>

        {/* Bonus/Malus Section using IonGrid */}
        <IonCard className="compact-card">
          <IonCardContent className="compact-card-content">
            <IonLabel className="section-title">Bonus/Malus:</IonLabel>
            <IonGrid className="bonus-grid">
              <IonRow className="ion-justify-content-center">
                <IonCol size="2.4">
                  <IonButton
                    fill="clear"
                    color="medium"
                    onClick={() => adjustBonus(-5)}
                    className="bonus-button"
                  >
                    -5
                  </IonButton>
                </IonCol>
                <IonCol size="2.4">
                  <IonButton
                    fill="clear"
                    color="medium"
                    onClick={() => adjustBonus(-1)}
                    className="bonus-button"
                  >
                    -1
                  </IonButton>
                </IonCol>
                <IonCol size="2.4">
                  <div className="bonus-value-display">{bonus}</div>
                </IonCol>
                <IonCol size="2.4">
                  <IonButton
                    fill="clear"
                    color="medium"
                    onClick={() => adjustBonus(1)}
                    className="bonus-button"
                  >
                    +1
                  </IonButton>
                </IonCol>
                <IonCol size="2.4">
                  <IonButton
                    fill="clear"
                    color="medium"
                    onClick={() => adjustBonus(5)}
                    className="bonus-button"
                  >
                    +5
                  </IonButton>
                </IonCol>
              </IonRow>
            </IonGrid>
          </IonCardContent>
        </IonCard>
      </IonContent>

      <IonFooter className="compact-footer">
        <IonToolbar>
          <IonGrid className="footer-grid">
            <IonRow className="ion-align-items-center">
              <IonCol>
                <IonLabel className="sum-label">
                  Total sum: {totalSum}
                  {bonus !== 0 && <span className="sum-detail"> ({diceSum}{bonus > 0 ? '+' : ''}{bonus})</span>}
                </IonLabel>
              </IonCol>
              <IonCol size="auto">
                <IonButton
                  fill="solid"
                  color="danger"
                  onClick={clearAll}
                  disabled={rolledDice.length === 0 && bonus === 0}
                  className="clear-button compact-button"
                >
                  <IonIcon icon={trashBinOutline} slot="start" />
                  Clear All
                </IonButton>
              </IonCol>
            </IonRow>
          </IonGrid>
        </IonToolbar>
      </IonFooter>
    </IonPage>
  );
};

export default GamePage;
