import React, { useState } from 'react';
import { useUI } from '../../store/useUI';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Save, HelpCircle } from 'lucide-react';

const INITIAL_PROFILES = {
  self: {
    name: 'Myself',
    bust: 36,
    waist: 29,
    hip: 39,
    shoulder: 14.5,
    blouseLength: 15,
    lehengaLength: 41,
  },
  spouse: {
    name: 'Spouse',
    chest: 40,
    waist: 34,
    shoulder: 18,
    kurtaLength: 42,
    sleeveLength: 25.5,
    neck: 16,
  },
  child: {
    name: 'Child',
    chest: 26,
    waist: 23,
    hip: 28,
    shoulder: 11,
    lehengaLength: 30,
  },
};

const TIPS = {
  bust: 'Measure around the fullest part of your chest, keeping the tape level.',
  chest: 'Measure around the broadest part of the chest.',
  waist: 'Measure around your natural waistline.',
  hip: 'Stand with feet together and measure around the fullest part of your hips.',
  shoulder: 'Measure across the back from one shoulder edge to the other.',
  blouseLength: 'From shoulder top down to where you want the blouse to end.',
  lehengaLength: 'From waist down to the floor with your footwear on.',
  kurtaLength: 'From shoulder down to just below the knee.',
  sleeveLength: 'From shoulder edge down to the wrist.',
  neck: 'Around the base of the neck with one finger of comfort space.',
};

export const CustomerMeasurements = () => {
  const { addToast } = useUI();
  const [activeKey, setActiveKey] = useState('self');
  const [profiles, setProfiles] = useState(INITIAL_PROFILES);
  const [unit, setUnit] = useState('in');
  const [activeTip, setActiveTip] = useState('bust');

  const current = profiles[activeKey];

  const handleChange = (field, raw) => {
    const num = parseFloat(raw) || 0;
    setProfiles({
      ...profiles,
      [activeKey]: {
        ...profiles[activeKey],
        [field]: unit === 'cm' ? parseFloat((num / 2.54).toFixed(1)) : num,
      },
    });
  };

  const formatVal = (val) => (unit === 'cm' ? (val * 2.54).toFixed(1) : val);

  const handleSave = () => {
    addToast({
      title: 'Sizes saved',
      message: `${current.name} measurements updated.`,
      type: 'success',
    });
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-fraunces text-2xl sm:text-3xl text-plum">My sizes</h1>
          <p className="text-sm text-plum-soft mt-1">
            Save simple body measurements for yourself or family.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="inline-flex rounded-lg border border-plum/15 bg-white p-0.5 text-sm">
            {['in', 'cm'].map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => setUnit(u)}
                className={`px-3 py-1.5 rounded-md font-medium transition-colors ${
                  unit === u ? 'bg-rose-deep text-white' : 'text-plum-soft hover:text-plum'
                }`}
              >
                {u === 'in' ? 'Inches' : 'CM'}
              </button>
            ))}
          </div>

          <Button variant="primary" size="sm" icon={Save} onClick={handleSave}>
            Save
          </Button>
        </div>
      </div>

      {/* Simple Person Tabs */}
      <div className="flex items-center gap-2">
        {Object.entries(profiles).map(([key, prof]) => (
          <button
            key={key}
            type="button"
            onClick={() => {
              setActiveKey(key);
              const first = Object.keys(prof).find((k) => k !== 'name');
              if (first) setActiveTip(first);
            }}
            className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
              activeKey === key
                ? 'bg-plum text-white border-plum'
                : 'bg-white border-plum/15 text-plum hover:bg-cream'
            }`}
          >
            {prof.name}
          </button>
        ))}
      </div>

      <Card className="p-6 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(current)
            .filter(([k]) => k !== 'name')
            .map(([field, val]) => (
              <div
                key={field}
                onClick={() => setActiveTip(field)}
                className={`p-3.5 rounded-xl border transition-colors ${
                  activeTip === field
                    ? 'border-rose-deep bg-[#FFF5F7]'
                    : 'border-plum/10 bg-cream'
                }`}
              >
                <label className="block text-sm font-medium text-plum capitalize mb-1.5">
                  {field.replace(/([A-Z])/g, ' $1')}
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    step={unit === 'cm' ? '1' : '0.5'}
                    value={formatVal(val)}
                    onChange={(e) => handleChange(field, e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-plum/20 bg-white text-sm text-plum focus:outline-none focus:ring-2 focus:ring-rose-deep/30"
                  />
                  <span className="text-sm text-plum-soft w-6">{unit}</span>
                </div>
              </div>
            ))}
        </div>

        {/* Simple inline help note */}
        <div className="flex items-start gap-2.5 p-4 rounded-xl bg-cream border border-plum/10 text-sm text-plum-soft">
          <HelpCircle className="w-4 h-4 text-rose-deep shrink-0 mt-0.5" />
          <p>
            <strong className="text-plum capitalize">{activeTip.replace(/([A-Z])/g, ' $1')}:</strong>{' '}
            {TIPS[activeTip] || 'Keep the tape flat and comfortable against your body.'}
          </p>
        </div>
      </Card>
    </div>
  );
};
