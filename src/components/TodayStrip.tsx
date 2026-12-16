import { useKabugaoNow, useKabugaoWeather } from "../lib/useKabugaoNow";

/**
 * "Today in Kabugao" strip: live weather (Open-Meteo) and Philippine time.
 * Readings are real or omitted — never faked. Weather is general guidance,
 * not an official warning; PAGASA and the MDRRMO remain authoritative.
 */
export function TodayStrip() {
  const now = useKabugaoNow();
  const weather = useKabugaoWeather();

  return (
    <section className="today" aria-label="Today in Kabugao">
      <div className="shell today__inner">
        <p className="today__label">Today in Kabugao</p>
        <div className="today__facts">
          {weather.status === "ready" ? (
            <span className="today__fact">
              <strong>{weather.temperature}</strong>
              {weather.description ? <span>{weather.description}</span> : null}
            </span>
          ) : (
            <span className="today__fact">
              <span>Weather reading unavailable right now</span>
            </span>
          )}
          {now ? (
            <span className="today__fact">
              <strong>{now.time} PHT</strong>
              <span>
                {now.day}, {now.date}
              </span>
            </span>
          ) : null}
        </div>
        <p className="today__note">
          Weather from Open-Meteo for Kabugao&rsquo;s coordinates — general guidance only, not an
          official warning. For advisories, follow PAGASA and the Kabugao MDRRMO.
        </p>
      </div>
    </section>
  );
}
