import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles.css';

export const portalItems = [
  ["Minecraft", "Gra survivalowa w otwartym świecie z ogromną swobodą budowania."],
  ["Cyberpunk 2077", "RPG w klimacie sci-fi z rozbudowaną narracją."],
  ["The Witcher 3", "Epicka gra RPG z otwartym światem i bogatą fabułą."],
  ["Stardew Valley", "Symulator farmy z elementami RPG i relacji międzyludzkich."],
  ["Hades", "Szybka gra akcji typu roguelike z ciekawą opowieścią."],
  ["Among Us", "Gra wieloosobowa oparta na dedukcji i współpracy/grze przeciwko sobie."],
  ["Celeste", "Platformówka o pokonywaniu własnych ograniczeń."],
  ["Portal 2", "Logiczna gra z zagadkami wykorzystującymi portal gun."],
  ["Factorio", "Gra o automatyzacji produkcji i logistyce."],
  ["Hollow Knight", "Metroidvania z piękną oprawą i wymagającą rozgrywką."]
];

export const quotes = [
  "Fun fact: Creeper powstał przez przypadek podczas edycji tekstury w Minecraft!",
  "Ciekawostka: The Witcher 3 zawiera setki godzin dialogów i questów.",
  "Wskazówka: Najlepszy build zależy od Twojego stylu gry, eksperymentuj!",
  "Porada: Robienie krótkich przerw poprawia focus i reakcje w grach akcji.",
  "Hasło dnia: Graj, ucz się i baw się dobrze!"
];

const container = document.getElementById('root');
const root = createRoot(container);
root.render(<App items={portalItems} quotes={quotes} />);
