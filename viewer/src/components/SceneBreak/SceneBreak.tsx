import { cn } from "../../lib/cn";
import styles from "./SceneBreak.module.css";

export interface SceneBreakProps {
  /** 回想の内側で起きた場面転換なら true（線・印をセピア調にする）。 */
  flashback?: boolean;
}

/**
 * 場面転換（カット割り）を示す軽い区切り。ラベルは付けず、線と印だけ。
 * 印はゲームの場面転換の画面（アイドルの色一色に白い点が 3 つ）をそのまま小さくしたもの。
 * 色は祖先が渡す `--scene-color`（その話のアイドルの色。Transcript が設定）で、
 * 無ければ地の灰色。回想の内側ではセピア調にして「まだ回想の中で場面だけ変わった」ことを示す。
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
