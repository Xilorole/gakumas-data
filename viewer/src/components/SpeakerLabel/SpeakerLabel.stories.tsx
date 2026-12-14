import type { Meta, StoryObj } from "@storybook/react";
import { SpeakerLabel } from "./SpeakerLabel";

const meta = {
  title: "本文/SpeakerLabel",
  component: SpeakerLabel,
  parameters: { layout: "padded" },
} satisfies Meta<typeof SpeakerLabel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const 広: Story = { args: { speaker: "広" } };
export const プロデューサー: Story = { args: { speaker: "プロデューサー" } };
export const プロデューサー_右寄せ: Story = {
  args: { speaker: "プロデューサー", align: "end" },
};
export const 未知の話者: Story = { args: { speaker: "名もなき生徒" } };

/** ゲームの話者プレートに合わせた色（アイドル 13 人・極月学園・それ以外）。 */
export const 話者の色: Story = {
  args: { speaker: "広" },
  render: () => (
    <div style={{ display: "grid", gap: 8 }}>
      {["咲季", "手毬", "ことね", "燕", "麻央", "リーリヤ", "千奈", "清夏", "広", "星南", "美鈴", "佑芽", "莉波", "香名江", "燐羽", "プロデューサー", "学園長"].map(
        (name) => (
          <SpeakerLabel key={name} speaker={name} />
        ),
      )}
    </div>
  ),
};
