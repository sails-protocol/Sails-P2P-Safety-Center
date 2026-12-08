import React, {useEffect, useMemo, useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import SafetyIcon from '../components/SafetyIcon';

const copy = {
  en: ['Search guides', 'Search by risk, topic, or keyword', 'No results found'],
  'pt-BR': ['Buscar guias', 'Busque por risco, tema ou palavra-chave', 'Nenhum resultado encontrado'],
  es: ['Buscar guías', 'Busca por riesgo, tema o palabra clave', 'No se encontraron resultados'],
  fr: ['Rechercher des guides', 'Recherchez par risque, thème ou mot-clé', 'Aucun résultat trouvé'],
  de: ['Leitfäden durchsuchen', 'Suche nach Risiko, Thema oder Stichwort', 'Keine Ergebnisse gefunden']
};
const normalizeSearch = value => String(value || "").normalize("NFD").replace(/\p{Diacritic}/gu, "").toLocaleLowerCase();
export default function SearchPage() {
  const {i18n, siteConfig} = useDocusaurusContext();
  const [query, setQuery] = useState('');
  const [guides, setGuides] = useState([]);
  const [loadError, setLoadError] = useState(false);
  const [loading, setLoading] = useState(true);
  const indexUrl = siteConfig.baseUrl + 'knowledge/index.json';
  const [title, placeholder, empty] = copy[i18n.currentLocale] || copy.en;
  const feedback = ({en:['Try a shorter word or browse the guides by topic.', 'Browse guides', 'Results'], 'pt-BR':['Tente uma palavra mais curta ou consulte os guias por tema.', 'Explorar os guias', 'Resultados'], es:['Prueba una palabra más corta o consulta las guías por tema.', 'Explorar las guías', 'Resultados'], fr:['Essayez un mot plus court ou parcourez les guides par thème.', 'Parcourir les guides', 'Résultats'], de:['Versuche es mit einem kürzeren Wort oder sieh dir die Leitfäden nach Themen an.', 'Leitfäden ansehen', 'Ergebnisse']})[i18n.currentLocale] || ['Try a shorter word or browse the guides by topic.', 'Browse guides', 'Results'];
  const loadingText = {en:'Loading guides…','pt-BR':'Carregando guias…',es:'Cargando guías…',fr:'Chargement des guides…',de:'Leitfäden werden geladen…'}[i18n.currentLocale] || 'Loading guides…';
  const errorMessage = {en:'Search index unavailable. Please try again later.', 'pt-BR':'A pesquisa está indisponível. Tente novamente mais tarde.', es:'La búsqueda no está disponible. Inténtalo de nuevo más tarde.', fr:'L’index de recherche est indisponible. Veuillez réessayer plus tard.', de:'Der Suchindex ist nicht verfügbar. Bitte versuche es später noch einmal.'}[i18n.currentLocale] || 'Search index unavailable.';
  useEffect(() => {
    let active = true;
    fetch(indexUrl).then(r => {if (!r.ok) throw Error('index unavailable'); return r.json();})
      .then(data => {if (active) setGuides(data.guides || []);})
      .catch(() => {if (active) setLoadError(true);})
      .finally(() => {if (active) setLoading(false);});
    return () => {active = false;};
  }, [indexUrl]);
  const matches = useMemo(() => {
    const needle = normalizeSearch(query.trim());
    if (!needle) return [];
    return guides.filter(g => g.locale === i18n.currentLocale &&
      [g.title, g.content].some(v => normalizeSearch(v).includes(needle)))
      .sort((a,b) => Number(normalizeSearch(b.title).includes(needle)) - Number(normalizeSearch(a.title).includes(needle)))
      .slice(0, 40);
  }, [query, guides, i18n.currentLocale]);
  return <Layout title={title}><main className="container margin-vert--lg">
    <h1>{title}</h1>
    <label htmlFor="safety-search">{placeholder}</label>
    <div className="safety-search-field"><SafetyIcon name="search"/>
      <input id="safety-search" className="safety-control" type="search" value={query} onChange={e => setQuery(e.target.value)}
        placeholder={placeholder}/>
    </div>
    {loading && <p role="status">{loadingText}</p>}
    {loadError && <div role="alert"><p>{errorMessage}</p><Link to="/guides/">{feedback[1]}</Link></div>}
    <div aria-live="polite" aria-atomic="true">{query.trim() && !loadError && !loading && <p>{matches.length === 0 ? empty : `${feedback[2]}: ${matches.length}`}</p>}</div>
    {query.trim() && !loadError && !loading && <div>{matches.length === 0 ? <><p>{feedback[0]}</p><Link to="/guides/">{feedback[1]}</Link></> :
      <ul className="safety-search-results">{matches.map(g => <li key={g.url} className="margin-bottom--md">
        <Link to={new URL(g.url).pathname}><strong>{g.title}</strong></Link>
      </li>)}</ul>}</div>}
  </main></Layout>;
}
