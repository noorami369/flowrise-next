import React from "react";

const HarmonizeSchedule = () => {
  return (
    <div className="px-4 py-10 md:py-14 md:px-6 lg:py-16">
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid gap-8 md:grid-cols-2 place-items-center">
          <img className="rounded-lg" src="/harmony-schedule.avif" alt="" />
          <div className="grid gap-4">
            <h2 className="font-bold leading-tight tracking-tight font-display text-slate-700 text-4xl md:text-5xl">
              Harmonize your schedule
            </h2>
            <p className="max-w-md text-lg font-body text-slate-600">
              Align tasks with your natural energy rhythms. Embrace tailored
              productivity.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HarmonizeSchedule;
