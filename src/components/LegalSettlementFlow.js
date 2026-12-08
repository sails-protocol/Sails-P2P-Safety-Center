import React from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './LegalSettlementFlow.module.css';

const labels = {
 en: ['Trade commitment','Funding verification','Payment and evidence','Dispute?','No','Yes','Dispute decision','Required settlement authorization','Settlement confirmed?','Yes','No or unknown','Confirmed outcome','Pending / recovery / unresolved','Reconcile evidence before further action'],
 'pt-BR': ['Compromisso da negociação','Verificação dos fundos','Pagamento e evidências','Disputa?','Não','Sim','Decisão da disputa','Autorização de liquidação exigida','Liquidação confirmada?','Sim','Não ou desconhecido','Resultado confirmado','Pendente / recuperação / não resolvido','Reconciliar evidências antes de nova ação'],
 es: ['Compromiso de la operación','Verificación de fondos','Pago y pruebas','¿Disputa?','No','Sí','Resolución de disputa','Autorización de liquidación exigida','¿Liquidación confirmada?','Sí','No o desconocido','Resultado confirmado','Pendiente / recuperación / no resuelto','Conciliar pruebas antes de actuar nuevamente'],
 fr: ['Engagement de la transaction','Vérification du financement','Paiement et preuves','Litige ?','Non','Oui','Décision de litige','Autorisation de règlement requise','Règlement confirmé ?','Oui','Non ou inconnu','Résultat confirmé','En attente / récupération / non résolu','Rapprocher les preuves avant toute nouvelle action'],
 de: ['Verpflichtung zum Trade','Verifizierung der Hinterlegung','Zahlung und Nachweise','Streitfall?','Nein','Ja','Streitfallentscheidung','Erforderliche Autorisierung der Abwicklung','Abwicklung bestätigt?','Ja','Nein oder unbekannt','Bestätigtes Ergebnis','Ausstehend / Wiederherstellung / ungeklärt','Nachweise vor weiteren Schritten abgleichen']
};
// Decorative visual equivalent; full localized text alternative immediately follows in the page.
export default function LegalSettlementFlow() {
 const {i18n}=useDocusaurusContext();
 const t=labels[i18n.currentLocale] || labels.en;
 const node=(i,kind='')=><div className={styles.node+' '+kind}>{t[i]}</div>;
 const arrow=()=> <div className={styles.arrow}>↓</div>;
 return <div className={styles.flow} data-legal-settlement-flow="true" aria-hidden="true">
  {node(0)}{arrow()}{node(1)}{arrow()}{node(2)}{arrow()}{node(3,styles.decision)}{arrow()}
  <div className={styles.branches}><div><div className={styles.edge}>{t[4]} ↓</div></div><div><div className={styles.edge}>{t[5]} ↓</div>{node(6)}</div></div>
  {arrow()}{node(7)}{arrow()}{node(8,styles.decision)}{arrow()}
  <div className={styles.branches}><div><div className={styles.edge}>{t[9]} ↓</div>{node(11)}</div><div><div className={styles.edge}>{t[10]} ↓</div>{node(12)}<div className={styles.edge}>↺ {t[13]}</div></div></div>
 </div>;
}
