import { SkillsMarquee } from "../lib/SkillsMarquee";
import { Actions, Available, Edge, Name, Portrait } from "./shared";
export function Summit() {
  return (
    <section className="hero summit" data-hero="">
      <div className="wrap summit-copy" data-enter="">
        <Portrait />
        <Name />
        <p>
          I’m a software developer in Melbourne. I build web and mobile apps,
          and work on Braille displays at Monash.
        </p>
        <Actions />
        <Available />
      </div>
      <div className="summit-foot">
        <Edge />
        <SkillsMarquee />
      </div>
    </section>
  );
}
