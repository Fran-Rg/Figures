import {
  IonContent,
  IonButton,
  IonPage,
  IonIcon,
} from '@ionic/react';
import { useEffect, useState } from 'react';
import { chevronForward } from 'ionicons/icons';
import QRCode from 'qrcode';
import './JoinPage.css';

interface JoinPageProps {
  start: () => void;
}

function JoinPage({ start }: JoinPageProps) {
  const [qrURL, setQRurl] = useState<string>("");

  useEffect(() => {
    QRCode.toDataURL(window.location.href, {
      width: 512,
      margin: 2,
      color: {
        dark: '#000000',
        light: '#FFFFFF'
      }
    })
      .then(setQRurl)
      .catch((err: string) => {
        console.error(err);
      });
  }, []);

  return (
    <IonPage>
      <IonContent fullscreen scrollY={false} className="join-content">
        {/* QR Code Section - Top 50% */}
        <div className="qr-section">
          {qrURL ? (
            <div className="qr-container">
              <img
                src={qrURL}
                alt="QR Code"
                className="qr-image"
              />
            </div>
          ) : (
            <div className="qr-placeholder">Generating QR Code...</div>
          )}
        </div>

        {/* Start Button Section - Bottom 50% */}
        <div className="button-section">
          <IonButton
            className="start-button"
            onClick={start}
          >
            Start
            <IonIcon slot="end" icon={chevronForward} />
          </IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
}

export default JoinPage;
