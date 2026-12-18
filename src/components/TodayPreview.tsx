'use client';

import { useState } from 'react';
import { Icon } from './ui';

const routine = [
  { title: 'Morning medicine', time: '8:00 am', icon: 'pill' },
  { title: 'Clinic visit', time: '11:30 am', icon: 'event' },
  { title: 'Mood check-in', time: '6:00 pm', icon: 'mood' },
];

export function TodayPreview() {
  const [done, setDone] = useState([true, false, false]);
  const count = done.filter(Boolean).length;
  return (
    <section className="landing-preview" aria-label="Interactive example of a day in Vitals">
      <div className="landing-preview__bar">
        <img src="/brand/vitals-symbol.svg" alt="" width={22} height={22} />
        Vitals / Today <span className="landing-demo">Interactive demo</span>
      </div>
      <div className="sample-day">
        <div className="sample-day__top">
          <div><p>Today’s care</p><h2>Good morning, <span>Alex</span></h2></div>
          <span className="sample-day__count" aria-live="polite">{count} of {routine.length} done</span>
        </div>
        <div className="sample-day__meter" aria-hidden="true"><span style={{ width: (count / routine.length) * 100 + '%' }} /></div>
        {routine.map(({ title, time, icon }, i) => (
          <button type="button" key={title} className="sample-task" aria-pressed={done[i]}
            onClick={() => setDone(old => old.map((value, index) => index === i ? !value : value))}>
            <span className="sample-task__icon"><Icon name={icon} size={21} /></span>
            <span>{title}<small>{time}</small></span>
            <span className="sample-task__tick">{done[i] && <Icon name="check" size={18} />}</span>
          </button>
        ))}
        <div className="sample-day__tip">
          <span>{count === routine.length ? 'All done for this sample day.' : 'Tap a task to try it. Nothing is saved.'}</span>
          <button type="button" onClick={() => setDone([true, false, false])}>Reset</button>
        </div>
      </div>
    </section>
  );
}
