import { isEnglish, language } from '@/content/restaurant';

// The menu numbers differ from the order on the supplied 1920 × 1280 sheet.
// Each coordinate is the centre of a circle in the original image.
const key = [
  { it: 'Cereali', en: 'Cereals', x: 294, y: 483 },
  { it: 'Crostacei', en: 'Crustaceans', x: 294, y: 808 },
  { it: 'Uova', en: 'Eggs', x: 516, y: 808 },
  { it: 'Pesce', en: 'Fish', x: 960, y: 483 },
  { it: 'Arachidi', en: 'Peanuts', x: 1626, y: 483 },
  { it: 'Soia', en: 'Soya', x: 1182, y: 483 },
  { it: 'Latte', en: 'Milk', x: 960, y: 808 },
  { it: 'Frutta a guscio', en: 'Tree nuts', x: 738, y: 483 },
  { it: 'Sedano', en: 'Celery', x: 516, y: 483 },
  { it: 'Senape', en: 'Mustard', x: 1182, y: 808 },
  { it: 'Semi di sesamo', en: 'Sesame seeds', x: 1404, y: 483 },
  { it: 'Anidride solforosa e solfiti', en: 'Sulphur dioxide and sulphites', x: 1404, y: 808 },
  { it: 'Lupini', en: 'Lupin', x: 1626, y: 808 },
  { it: 'Molluschi', en: 'Molluscs', x: 738, y: 808 },
];

function AllergenIcon({ entry }: { entry: typeof key[number] }) {
  const size = 186;
  const style = {
    backgroundSize: `${1920 / size * 100}% auto`,
    backgroundPosition: `${(entry.x - size / 2) / (1920 - size) * 100}% ${(entry.y - size / 2) / (1280 - size) * 100}%`,
  };

  return <span aria-hidden="true" className="allergen-icon" style={style} />;
}

export function AllergenKey() {
  return (
    <ol className="allergen-list">
      {key.map(entry => (
        <li key={entry.it}>
          <span><AllergenIcon entry={entry} />{entry[language]}</span>
        </li>
      ))}
    </ol>
  );
}

export function AllergenCodes({ codes }: { codes: string | undefined }) {
  if (!codes) return null;
  const entries = codes.split('-').map(code => ({ code, entry: key[Number(code) - 1] }));

  return (
    <a className="allergen-codes" href="#allergeni">
      <span className="visually-hidden">{isEnglish ? 'Allergens' : 'Allergeni'} </span>
      {entries.map(({ code, entry }, index) => (
        <span className="allergen-badge" key={code} title={entry[language]}>
          <AllergenIcon entry={entry} />{code}
          <span className="visually-hidden"> {entry[language]}{index < entries.length - 1 ? ', ' : ''}</span>
        </span>
      ))}
    </a>
  );
}
