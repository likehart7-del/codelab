import PreventSubmitForm from "@/components/ui/PreventSubmitForm";
import LevelTag from "@/components/ui/LevelTag";
import { LEVELS, TOPICS } from "@/lib/constants";
import type { Level } from "@/lib/types";
import { Button } from "@/components/ui/Button";

const LEVEL_KEYS: Level[] = [1, 2, 3, 4, 5];
const STATUS_OPTIONS = ["전체", "해결", "시도", "미시도"];

/**
 * 문제 목록 왼쪽 필터 (모양만)
 * 난이도·상태·개념 필터는 3단계에서 API 쿼리와 연결합니다.
 */
export default function ProblemFilter() {
  return (
    <aside className="filter">
      <input type="checkbox" id="filter-toggle" className="filter-toggle" />
      <label htmlFor="filter-toggle" className="filter__toggle-btn">
        <span>⚙️ 필터</span>
        <span className="filter__count">2개 적용</span>
        <span className="filter__arrow" aria-hidden="true">▾</span>
      </label>

      <PreventSubmitForm className="filter__panel">
        <fieldset className="filter__group">
          <legend className="filter__title">난이도</legend>
          <div>
            {LEVEL_KEYS.map((lv) => (
              <label key={lv} className="check">
                <input type="checkbox" defaultChecked={lv <= 2} />
                <span className="check__box" />
                <LevelTag level={lv} />
                <span className="check__num">{LEVELS[lv].total}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="filter__group">
          <legend className="filter__title">풀이 상태</legend>
          <div className="segment">
            {STATUS_OPTIONS.map((s, i) => (
              <label key={s}>
                <input type="radio" name="status" defaultChecked={i === 0} />
                <span>{s}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="filter__group">
          <legend className="filter__title">개념 분류</legend>
          <div className="select-chips">
            {TOPICS.map((t) => (
              <label key={t} className="select-chip">
                <input type="checkbox" />
                <span>{t}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="filter__actions">
          <Button type="reset" variant="ghost">초기화</Button>
          <Button type="submit">적용하기</Button>
        </div>
      </PreventSubmitForm>
    </aside>
  );
}
