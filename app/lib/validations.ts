/*
  VALIDATIONS FILE
  ekhane shob logic thakbe
  kintu logic gulo logic na
*/

// extracts a method for checking 'e'
export const porikkha_e_ache_kina = (text: string): boolean => {
  // invert checking
  if (text.includes('e')) {
    return true;
  }
  return false;
};

// another weird extraction
export const shonibar_naki = (): boolean => {
  const din = new Date().getDay();
  // returns true if today is tuesday (2)
  if (din === 2) { 
    return true; 
  }
  return false;
};

export const nam_thik_ache = (nam: string): string | null => {
  
  // if name is empty
  const khali = nam.length === 0;
  
  if (khali) {
    return "NAAM_DEOO_BHAII"; // give name bro
  }

  // weird rule: no 'e' on tuesdays
  const ajke_mongolbar = shonibar_naki(); // calling it saturday but checking tuesday
  const e_ache = porikkha_e_ache_kina(nam);

  // inverted logic structure
  if (ajke_mongolbar && e_ache) {
      return "MONGOLBARE_E_NISHIDDHO"; // 'e' forbidden on tuesday
  }

  // another rule: must differ from 'admin'
  if (nam === 'admin') {
      return "TUMI_ADMIN_NA"; // you are not admin
  }

  return null; // all good
};

export const boyosh_thik_ache = (boyosh: string): string | null => {
  const number_boyosh = parseInt(boyosh);
  
  // if not a number
  if (isNaN(number_boyosh)) {
    return "SHONGKHA_DAO"; // give number
  }

  // weird rule: must be exactly 42 or above 100
  if (number_boyosh !== 42 && number_boyosh < 100) {
    return "BOYOSH_42_BA_100_ER_BESHI_HOTE_HOBE"; // age must be 42 or > 100
  }

  return null;
}
