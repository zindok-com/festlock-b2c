// EDC THAILAND 2026: 공연 시간이 아직 없어서 시간표 대신 "날짜 → 무대 → 아티스트 카드"로 고르는 라인업 페이지.
//  - 카드 탭 = 고르기/풀기, 꾹 누르기 = 아티스트 창 (다른 페스티벌과 같은 FestSheet)
//  - 고른 라인업은 "내 라인업" 배경화면(인스타 스토리 9:16 · 폰 배경화면)으로 저장 (edcthCanvas.ts)
//  - 시간표가 발표되면 edcth.ts 에 시간을 넣고 VacPage 같은 시간표 화면으로 바꾼다
import { useCallback, useMemo, useState, type CSSProperties } from "react";
import { Tutorial, type TutConfig } from "../components/Tutorial";
import { OfflineChip } from "./OfflineSheet";
import { LangMenu, Rich, useI18n } from "../i18n";
import { EDCTH_DAYS, EDCTH_HOSTS, EDCTH_ITEMS, EDCTH_STAGES } from "./edcth";
import { initialsOf, useFestTheme, useSelection } from "./common";
import { festFace } from "./faces";
import { FestSheet, PosterViewer, useLongPress, usePoster } from "./parts";
import { FestExport, type ExportOpt, type RenderOpt } from "./FestExport";
import { ensureFonts, loadPhotos } from "./festCanvas";
import { renderEdcTh } from "./edcthCanvas";
import type { FItem } from "./types";
import { FestFooter, useArmedReset, useBodyLock, useToast } from "./shell";
import "./fest.css";

const SLUG = "edc-thailand-2026";
const FACE = "edcth";
const POSTERS = [{ src: "/poster/edcth-key.webp", key: "f.posterKey" }];
const VALID = new Set(EDCTH_ITEMS.map((i) => i.id));
const BYID = Object.fromEntries(EDCTH_ITEMS.map((i) => [i.id, i]));
const STAGE = Object.fromEntries(EDCTH_STAGES.map((s) => [s.key, s]));
const EXPORT_OPTS: ExportOpt[] = ["lock", "noPhoto"];
const ALL = "all";
// 튜토리얼: 드랍이 있는 아티스트 카드로 시연 (없으면 두 번째 카드)
const TUT: TutConfig = {
  storageKey: "fl:edcth:tut",
  block: ".edl-grid .edl-card:nth-child(2)",
  blockFallback: ".edl-card",
  text: { "tut.s1.b": "f.edcth.tut.s1.b", "tut.s3.b": "f.tut.s3.b" },
  dropSlug: SLUG,
  sample: "/tutorial/edcth.webp",
  offline: true,
};

function Card({ it, on, onToggle, onInfo }: { it: FItem; on: boolean; onToggle: (id: string) => void; onInfo: (id: string) => void }) {
  const { t } = useI18n();
  const lp = useLongPress(() => onInfo(it.id));
  const src = festFace(FACE, it.id);
  const [failed, setFailed] = useState(false);
  const st = STAGE[it.stage];
  return (
    <button
      type="button"
      data-id={it.id}
      className={"edl-card" + (on ? " on" : "")}
      style={{ "--sc": st.color, "--si": st.ink } as CSSProperties}
      aria-pressed={on}
      aria-label={`${it.en}${it.tag ? " (" + it.tag + ")" : ""}, ${st.name}. ${t("blk.hold")}`}
      onClick={() => !lp.consumed() && onToggle(it.id)}
      onContextMenu={(e) => {
        e.preventDefault();
        onInfo(it.id);
      }}
      {...lp.handlers}
    >
      <span className="edl-ph">
        {src && !failed ? <img src={src} alt="" loading="lazy" decoding="async" draggable={false} onError={() => setFailed(true)} /> : <span className="edl-ini">{initialsOf(it.en)}</span>}
        {on && (
          <span className="edl-chk" aria-hidden="true">
            ✓
          </span>
        )}
      </span>
      <span className="edl-nm">{it.en}</span>
      {it.tag && <span className="edl-tag">{it.tag}</span>}
    </button>
  );
}

export function EdcThPage() {
  const { t, lang } = useI18n();
  const [dayId, setDayId] = useState(EDCTH_DAYS[0].id);
  const DAY = EDCTH_DAYS.find((d) => d.id === dayId) ?? EDCTH_DAYS[0];
  useFestTheme("edcth");
  const poster = usePoster();
  const { sel, setSel, toggle } = useSelection(SLUG, VALID);
  const [info, setInfo] = useState<string | null>(null);
  const [exporting, setExporting] = useState(false);
  const [tut, setTut] = useState(() => {
    try {
      return localStorage.getItem(TUT.storageKey) !== "1";
    } catch {
      return true;
    }
  });
  const tutInfo = useCallback((id: string | null) => setInfo(id), []);
  const { toast, node: toastNode } = useToast();
  useBodyLock(!!info || exporting || tut);
  const { armed, reset } = useArmedReset(() => setSel(new Set()));

  const total = sel.size;
  const perDay = useMemo(() => Object.fromEntries(EDCTH_DAYS.map((d) => [d.id, EDCTH_ITEMS.filter((i) => i.day === d.id && sel.has(i.id)).length])), [sel]);
  const sections = useMemo(
    () => EDCTH_STAGES.map((st) => ({ st, items: EDCTH_ITEMS.filter((i) => i.day === dayId && i.stage === st.key) })).filter((s) => s.items.length),
    [dayId],
  );

  const daysOf = (ids: string[]) => (ids[0] === ALL ? EDCTH_DAYS : EDCTH_DAYS.filter((d) => ids.includes(d.id)));
  const render = useCallback(
    async (ids: string[], { ratio, lock, noPhoto }: RenderOpt) => {
      const days = daysOf(ids);
      const picks = EDCTH_ITEMS.filter((i) => sel.has(i.id) && days.some((d) => d.id === i.day));
      const [, photos] = await Promise.all([ensureFonts(), noPhoto ? Promise.resolve(new Map()) : loadPhotos(FACE, picks.map((i) => i.id))]);
      return renderEdcTh({ ratio, lock, noPhoto, days, stages: EDCTH_STAGES, picks, photos });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [sel],
  );

  const infoIt = info ? BYID[info] : null;
  return (
    <>
      <div className="wrap zon edth">
        <header className="hero zon-hero">
          <div className="hero-top">
            <a className="fx-back" href="/" aria-label="FestLock">
              <span aria-hidden="true">←</span>
            </a>
            <a className="brand" href="/" aria-label="FestLock">
              <img src="/event/festlock.webp" alt="" width={22} height={22} />
              <span>
                Fest<b>Lock</b>
              </span>
            </a>
            <LangMenu />
          </div>
          <div className="zon-head">
            <button type="button" className="fx-thumb" onClick={poster.show} aria-label={t("f.poster")}>
              <img src="/poster/edcth-key.webp" alt="" width={105} height={131} />
            </button>
            <div className="zon-head-txt">
              <p className="zon-when">{t("f.edcth.when")}</p>
              <h1 className="zon-logo" aria-label="EDC THAILAND 2026">
                EDC THAILAND <span>2026</span>
              </h1>
              <p className="zon-where">{t("f.edcth.where")}</p>
              <button type="button" className="fx-pbtn" onClick={poster.show}>
                {t("f.poster")}
              </button>
            </div>
          </div>
          <p>
            <Rich text={t("f.edcth.intro")} />
          </p>
          <p className="legend">
            <Rich text={t("f.edcth.legend")} />
          </p>
        </header>

        <div className="sticky zon-sticky">
          <div className="seg ft-days" role="tablist" aria-label={t("f.days.aria")}>
            {EDCTH_DAYS.map((d) => (
              <button key={d.id} type="button" role="tab" aria-selected={d.id === dayId} aria-pressed={d.id === dayId} onClick={() => setDayId(d.id)}>
                {d.label[lang]}
                {perDay[d.id] > 0 && <i>{perDay[d.id]}</i>}
              </button>
            ))}
          </div>
          <div className="zon-bar">
            <OfflineChip slug={SLUG} />
            <button className="chip help" type="button" aria-label={t("help")} onClick={() => setTut(true)}>
              ?
            </button>
          </div>
        </div>

        <div className="edl" key={dayId}>
          {sections.map(({ st, items }) => {
            const host = EDCTH_HOSTS[dayId]?.[st.key];
            const n = items.filter((i) => sel.has(i.id)).length;
            return (
              <section key={st.key} className="edl-sec" style={{ "--sc": st.color, "--si": st.ink } as CSSProperties} aria-label={st.name}>
                <div className="edl-head">
                  <h2>{st.name}</h2>
                  {host && <span className="edl-host">{t("f.edcth.hosted", { h: host })}</span>}
                  {n > 0 && <span className="edl-n">{n}</span>}
                </div>
                {st.key === "tba" && <p className="edl-note">{t("f.edcth.tbaStage")}</p>}
                <div className="edl-grid">
                  {items.map((it) => (
                    <Card key={it.id} it={it} on={sel.has(it.id)} onToggle={toggle} onInfo={setInfo} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        <FestFooter note={t("f.edcth.foot")} />
      </div>

      <div className="bar">
        <div className="bar-in">
          <div className="sum" aria-live="polite">
            <div>
              <Rich text={t("sum.sel", { n: total })} />
            </div>
          </div>
          <button className="btn ghost" type="button" onClick={reset} disabled={total === 0 && !armed}>
            {armed ? t("reset.arm") : t("reset")}
          </button>
          <button className="btn main" type="button" disabled={total === 0} onClick={() => setExporting(true)}>
            {t("make.wall")}
          </button>
        </div>
      </div>

      {infoIt && (
        <FestSheet
          key={infoIt.id}
          fest={FACE}
          slug={SLUG}
          it={infoIt}
          stage={STAGE[infoIt.stage]}
          day={EDCTH_DAYS.find((d) => d.id === infoIt.day) ?? DAY}
          koFirst={false}
          nameOf={(id) => (BYID[id] ? BYID[id].en : id)}
          on={sel.has(infoIt.id)}
          onToggle={() => toggle(infoIt.id)}
          onClose={() => setInfo(null)}
          inTutorial={tut}
        />
      )}
      {exporting && (
        <FestExport
          segs={[...EDCTH_DAYS.map((d) => ({ id: d.id, label: d.label[lang] })), { id: ALL, label: t("f.edcth.all") }]}
          initial={(EDCTH_DAYS.find((d) => perDay[d.id] > 0) ?? DAY).id}
          emptyText={t("f.exp.emptyDay")}
          isEmpty={(ids) => !EDCTH_ITEMS.some((i) => daysOf(ids).some((d) => d.id === i.day) && sel.has(i.id))}
          render={render}
          hoursFor={() => []}
          firstPick={() => null}
          fileName={(k, r) => `EDC-THAILAND-2026-${k}-${r}.png`}
          onClose={() => setExporting(false)}
          toast={toast}
          opts={EXPORT_OPTS}
        />
      )}
      {poster.open && <PosterViewer title="EDC THAILAND 2026" posters={POSTERS.map((p) => ({ src: p.src, label: t(p.key) }))} onClose={poster.hide} />}
      {tut && <Tutorial config={TUT} onClose={() => setTut(false)} onInfo={tutInfo} />}
      {toastNode}
    </>
  );
}
