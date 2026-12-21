import config from "../config.js";
import { fill, getBirthdayInfo } from "../utils.js";

export default function Hero() {
  const { age } = getBirthdayInfo(config.birthday);
  const vars = { name: config.herName, age };

  return (
    <header className="hero">
      <div className="hero__orb" aria-hidden="true" />
      <div className="wrap hero__inner">
        <h1 className="hero__title">{fill(config.hero.title, vars)}</h1>
        <p className="hero__line">{fill(config.hero.ageLine, vars)}</p>
      </div>
      <a href="#together" className="hero__cue">
        <span>{config.hero.cue}</span>
        <i aria-hidden="true" />
      </a>
    </header>
  );
}
