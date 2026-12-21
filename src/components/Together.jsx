import config from "../config.js";
import useNow from "../hooks/useNow.js";
import { plural, splitDuration } from "../utils.js";

export default function Together() {
  const now = useNow(1000);
  const { days, hours, minutes, seconds } = splitDuration(now - new Date(config.togetherSince));
  const t = config.together;

  return (
    <section className="section together" id="together">
      <div className="wrap">
        <p className="together__text">
          {t.before} <b>{plural(days, "day")}</b>, <b>{plural(hours, "hour")}</b>,{" "}
          <b>{plural(minutes, "minute")}</b> and <b>{plural(seconds, "second")}</b>, {t.after}
        </p>
      </div>
    </section>
  );
}
