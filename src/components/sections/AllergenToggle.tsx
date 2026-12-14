import { useState } from 'react';
import { isEnglish } from '@/content/restaurant';

const preference = 'icapuleti.showAllergens';

function readPreference() {
  try {
    return localStorage.getItem(preference) === 'true';
  } catch {
    return false;
  }
}

export default function AllergenToggle() {
  const [visible, setVisible] = useState(readPreference);

  function toggle() {
    setVisible(!visible);
    try {
      localStorage.setItem(preference, String(!visible));
    } catch {
      // The switch still works for this page when browser storage is blocked.
    }
  }

  return (
    <button type="button" className="allergen-toggle" role="switch" aria-checked={visible} onClick={toggle}>
      {isEnglish ? 'Show allergens' : 'Mostra allergeni'}
      <span aria-hidden="true" />
    </button>
  );
}
