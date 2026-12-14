import { useRef } from 'react';
import { useReducedMotion, useReveal } from '../lib/motion';
import Milestones from './Milestones';
import Scene from './Scene';
import Training from './Training';

// Training, then sideways to the milestones.
export default function Journey() {
  const ref = useRef(null);
  useReveal(ref, useReducedMotion());

  return (
    <Scene className="paper" axis="x" lead="#F2F2F2" hold={(vw, vh) => vh * 0.2}>
      <div ref={ref} className="strip">
        <Training />
        <Milestones />
      </div>
    </Scene>
  );
}
