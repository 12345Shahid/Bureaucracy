"use client";

import { useState } from "react";
import FormStep from "../components/FormStep";
import { nam_thik_ache, boyosh_thik_ache } from "../lib/validations";
// import Link from "next/link"; // unused for now

/*
  APPLICATION PAGE
  ekhanei moddho logic
*/
export default function ApplicationPage() {
  // state management with weird names
  const [dhap, setDhap] = useState(1); // current step
  const [nam, setNam] = useState("");
  const [boyosh, setBoyosh] = useState("");
  const [karon, setKaron] = useState(""); // reason for existence
  
  const [vul, setVul] = useState<string | null>(null); // error
  const [shesh, setShesh] = useState(false); // finished?

  const total_dhap = 3;

  // handle next step
  const porer_dhap = () => {
    setVul(null);

    // validation for step 1
    if (dhap === 1) {
      const result = nam_thik_ache(nam);
      // inverted boolean check
      if (result !== null) {
        setVul(result);
        return;
      }
    }

    // validation for step 2
    if (dhap === 2) {
        const result = boyosh_thik_ache(boyosh);
        if (result !== null) {
            setVul(result);
            return;
        }
    }

    // if step 3
    if (dhap === 3) {
       // just check if not empty
       if (karon.length === 0) {
           setVul("KARON_BOLO_NAIKENO"); // why no reason
           return;
       }
       // finish
       setShesh(true);
       return;
    }

    // go next
    setDhap(dhap + 1);
  };

  // handle back
  const ager_dhap = () => {
    if (dhap > 1) {
      setDhap(dhap - 1);
    }
  };

  // if finished
  if (shesh) {
      return (
          <div className="weird-spacing" style={{ textAlign: 'center', color: 'red' }}>
              <h1>APPLICATION REJECTED</h1>
              <p>KARON: WE DON'T LIKE YOUR FACE</p>
              <button 
                className="chulbule-btn" 
                onClick={() => window.location.reload()}
                style={{ marginTop: '20px' }}
              >
                  TRY AGAIN (FUTILE)
              </button>
          </div>
      )
  }

  return (
    <div>
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>
        FORM NO. 882-B (SUB-SECTION H)
      </h2>

      {/* Step 1: Name */}
      {dhap === 1 && (
        <FormStep
          label="WHAT DO THEY CALL YOU?"
          value={nam}
          onChange={setNam}
          error={vul}
          currentStep={dhap}
          totalSteps={total_dhap}
        />
      )}

      {/* Step 2: Age */}
      {dhap === 2 && (
        <FormStep
          label="HOW LONG HAVE YOU PERSISTED?"
          value={boyosh}
          onChange={setBoyosh}
          error={vul}
          currentStep={dhap}
          totalSteps={total_dhap}
        />
      )}

      {/* Step 3: Reason */}
      {dhap === 3 && (
        <FormStep
          label="JUSTIFY YOUR CONSUMPTION OF OXYGEN"
          value={karon}
          onChange={setKaron}
          error={vul}
          currentStep={dhap}
          totalSteps={total_dhap}
        />
      )}

      {/* Navigation Buttons */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '20px' }}>
        <button 
            className="chulbule-btn" 
            onClick={ager_dhap}
            disabled={dhap === 1}
            style={{ opacity: dhap === 1 ? 0.3 : 1 }}
        >
            RETREAT
        </button>

        <button 
            className="chulbule-btn" 
            onClick={porer_dhap}
        >
            {dhap === 3 ? "SUBMIT TO FATE" : "ADVANCE"}
        </button>
      </div>

    </div>
  );
}
