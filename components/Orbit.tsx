import Image from 'next/image';
import Icon from './Icon';
import type { IconName } from '@/lib/services';

/* Rotating wheel: the whole ring (dotted lines, spokes AND icons) rotates continuously,
   while each icon counter-rotates so it always stays upright. Pauses on hover. */
export default function Orbit({ icons, labels, speed = 40 }: { icons: IconName[]; labels?: string[]; speed?: number }) {
  const n = icons.length;
  return (
    <div className="orbit" style={{ ['--spin' as string]: `${speed}s` }} aria-hidden="true">
      <div className="orbit-glow" />
      <div className="orbit-rotor">
        <div className="ring r1" />
        <div className="ring r2" />
        {icons.map((_, i) => (
          <div key={`s${i}`} className="spoke" style={{ transform: `rotate(${-90 + (i * 360) / n}deg)` }} />
        ))}
        {icons.map((ic, i) => {
          const a = ((-90 + (i * 360) / n) * Math.PI) / 180;
          return (
            <div key={ic + i} className="node" style={{ left: `${50 + 42 * Math.cos(a)}%`, top: `${50 + 42 * Math.sin(a)}%`, ['--k' as string]: i }}>
              <span className="node-in">
                <Icon name={ic} />
                {labels?.[i] && <small>{labels[i]}</small>}
              </span>
            </div>
          );
        })}
      </div>
      <div className="core">
        <Image src="/images/mark.png" alt="" width={600} height={433} sizes="120px" />
      </div>
    </div>
  );
}
