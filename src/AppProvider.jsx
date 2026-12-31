import React, { createContext, useRef, useState } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const puzzleJSON = {
    vword: "Freud",
    refs: {
      es: [
      "Antigua teoría pseudocientífica, hoy sin validez, que afirmaba poder determinar rasgos del cáracter y de la personalidad basándose en la forma del cráneo y las facciones.",
      "Fuerza que durante el análisis «se defiende por todos los medios contra la curación y a toda costa quiere aferrarse a la enfermedad y el padecimiento»",
      "Complejo de...",
      "Fuente de estímulos en constante fluir, procedente de una excitación interna (a diferencia del estímulo que es externo) y está ligada a un objeto, el cual es transitorio. Su satisfacción es parcial.",
      "Proyección, introyección, identificación proyectiva, todos estos son mecanismos de..."
    ],
      en: [
        "Pseudoscientific theory, now discredited, that claimed to determine character and personality traits based on the shape of the skull and facial features.",
        "Force that during analysis 'defends itself by all means against cure and at all costs wants to cling to illness and suffering'",
        "Oedipus complex...",
        "Source of stimuli in constant flux, arising from an internal excitation (unlike external stimuli) and attached to an object, which is transient. Its satisfaction is partial.",
        "Projection, introjection, projective identification — all these are mechanisms of..."
      ]
    },
    answers: [
      "frenologia",
      "resistencia",
      "edipo",
      "pulsion",
      "defensa"
    ]
  };

  const [showAnswers, setShowAnswers] = useState(false);
  const [answers, setAnswers] = useState(puzzleJSON.answers);
  const [vword, setVword] = useState(puzzleJSON.vword);
  // const [refs, setRefs] = useState(puzzleJSON.refs);

  // refs now depends on lang
  const [refs, setRefs] = useState(puzzleJSON.refs[lang]);

  useEffect(() => {
    setRefs(puzzleJSON.refs[lang]);
    localStorage.setItem('language', lang);
  }, [lang]);


  const original_colors = useRef({
    '--c': '#3C096C',
    '--d': '#5A189A',
    '--e': '#7B2CBF',
    '--f': '#9D4EDD',
  });

  const [colors, setColors] = useState(original_colors.current);
  const [lang, setLang] = useState(localStorage.getItem('language') || 'en');
  const timerDuration = 300; // 5 minutes
  const [timerRef, setTimerRef] = useState(null);

  const value = {
    showAnswers, setShowAnswers,
    vword, setVword,
    refs, setRefs,
    answers, setAnswers,
    colors, setColors, original_colors,
    lang, setLang,
    timerDuration, timerRef, setTimerRef
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};
