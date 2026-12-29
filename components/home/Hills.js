/** Layered ridges with one lit cottage. The big word rises from behind the middle ridge. */
export default function Hills() {
  return (
    <div className="hills" aria-hidden="true">
      <svg className="hills__a" viewBox="0 0 1440 300" preserveAspectRatio="none"><path d="M0 120 130 74l110 38 150-86 140 78 120-34 150 66 130-92 140 70 120-44 110 52 140-46v254H0Z" /></svg>
      <svg className="hills__b" viewBox="0 0 1440 300" preserveAspectRatio="none"><path d="M0 96 120 60l150 44 170-66 150 58 160-26 150 44 170-72 150 56 110-26 110 34v198H0Z" /></svg>
      <svg className="hills__c" viewBox="0 0 1440 300" preserveAspectRatio="none"><path d="M0 60 190 24l170 40 200-34 190 40 180-24 200 28 170-40 140 26v240H0Z" /></svg>
      <svg className="hills__home" viewBox="0 0 220 120">
        <path d="M14 120 30 74l-8 2 14-28-7 2L42 18l13 32-7-2 14 28-8-2 16 46ZM168 120l12-36-6 2 11-22-6 1 11-26 11 26-6-1 11 22-6-2 12 36ZM74 120V84L64 88l46-42 46 42-10-4v36Z" />
        <path className="hills__lit" d="M88 92h16v14H88ZM116 92h16v14h-16Z" />
      </svg>
    </div>
  );
}
