import Image from "next/image";
import type { MascotCharacterSpec } from "@/lib/mascot/genshuTrioProfile";

/**
 * 立繪軌專用元件：完整背景場景圖（宣紙陽面／墨底陰面兩版）。
 * 場景遮罩：矩形畫面、object-cover 定焦主體、邊緣淡入。
 * 禁止放入 Q 版貼紙、禁止點擊跳變、禁止小頭像裁切。
 */
export function MascotStandingScene({
  mascot,
  className = "",
}: {
  mascot: MascotCharacterSpec;
  className?: string;
}) {
  return (
    <figure
      aria-label={`${mascot.nameZh}立繪`}
      className={`mascot-scene-mask relative m-0 overflow-hidden ${className}`}
    >
      <Image
        src={mascot.standingSceneSrc.yang}
        alt={`${mascot.nameZh}立繪`}
        width={900}
        height={1125}
        priority
        unoptimized
        className="mascot-scene-yang h-full w-full object-cover object-center"
      />
      <Image
        src={mascot.standingSceneSrc.yin}
        alt=""
        aria-hidden="true"
        width={900}
        height={1125}
        unoptimized
        className="mascot-scene-yin absolute inset-0 h-full w-full object-cover object-center"
      />
    </figure>
  );
}
