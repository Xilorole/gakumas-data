import { cn } from "../../lib/cn";
import styles from "./SceneBreak.module.css";

export interface SceneBreakProps {
  /** 回想の内側で起きた場面転換なら true（線・印をセピア調にする）。 */
  flashback?: boolean;
}

/**
 * 場面転換（カット割り）を示す軽い区切り。ラベルは付けず、線と中央の点 3 つだけ
 * （点 3 つはゲームの場面転換の画面と同じ形）。読む流れを止めないよう、色は線と同じ静かな色に
 * する。回想の内側ではセピア調にして「まだ回想の中で場面だけ変わった」ことを示す。
 */
export function SceneBreak({ flashback }: SceneBreakProps) {
  return (
    <div className={cn(styles.line, flashback && styles.flashback)}>
      <span className={styles.mark} aria-hidden>
        <i />
        <i />
        <i />
      </span>
    </div>
  );
}
