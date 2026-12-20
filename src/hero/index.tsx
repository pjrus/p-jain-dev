import { useSearch, useHydrated } from "@tanstack/react-router";
import { Skyline, Typeset, Garden, Keypad, Gallery } from "./variations";
import { Profile } from "./Profile";
import { Braille, Sketch, Workbench, Letter } from "./alternatives";

// Only the selected component ships on the public site.
const PublishedHero = Profile;
const previews = import.meta.env.DEV || import.meta.env.MODE === "concepts";

function Preview() {
  const { hero } = useSearch({ strict: false }) as { hero?: unknown };
  const options = [
    Profile,
    Skyline,
    Typeset,
    Braille,
    Garden,
    Sketch,
    Workbench,
    Letter,
    Keypad,
    Gallery,
  ];
  const Choice = useHydrated()
    ? (options[Number(hero) - 1] ?? PublishedHero)
    : PublishedHero;
  return <Choice />;
}
export function Hero() {
  return previews ? <Preview /> : <PublishedHero />;
}
