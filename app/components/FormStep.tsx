import React from 'react';

// weird interface naming
interface DhapProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
  error: string | null;
  totalSteps: number;
  currentStep: number;
}

/*
  FORM STEP COMPONENT
  ekhane ekta dhap thakbe
*/
const FormStep: React.FC<DhapProps> = ({ 
  label, 
  value, 
  onChange, 
  error, 
  totalSteps, 
  currentStep 
}) => {
  
  // Backwards progress logic
  // if you are at step 1 of 3, progress is 100%
  // at step 3 of 3, progress is 33% 
  // wait, that logic is weird enough
  const progression = ((totalSteps - currentStep + 1) / totalSteps) * 100;

  return (
    <div className="weird-spacing brutal-border" style={{ padding: '20px' }}>
      
      {/* progress bar that goes backwards */}
      <div style={{ border: '1px solid white', height: '20px', marginBottom: '20px', display: 'flex', flexDirection: 'row-reverse' }}>
        <div style={{ 
          width: `${progression}%`, 
          backgroundColor: 'red', 
          height: '100%' 
        }}>
        </div>
      </div>
      <p style={{ fontSize: '0.8rem', textAlign: 'right' }}>
        DISTANCE TO DOOM: {progression.toFixed(0)}%
      </p>

      <label style={{ display: 'block', marginBottom: '10px', fontSize: '1.2rem' }}>
        {label}
      </label>

      {/* 
        Input field 
        shada kalo mix 
      */}
      <input 
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: '100%',
          padding: '10px',
          backgroundColor: 'black',
          color: 'white',
          border: '2px solid white',
          fontFamily: 'monospace',
          fontSize: '1rem'
        }}
      />

      {/* Error message */}
      <div style={{ height: '30px', marginTop: '10px' }}>
        {error && (
          <span style={{ color: 'yellow', backgroundColor: 'red', padding: '2px' }}>
            !!! {error} !!!
          </span>
        )}
      </div>

    </div>
  );
};

export default FormStep;
