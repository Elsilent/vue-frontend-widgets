import numeral from 'numeral';
import safeNumeral from './safe_numeral';

// Set defaults for numeral
numeral.localeData().delimiters.thousands = ' ';
numeral.localeData().delimiters.decimal = ',';

export default safeNumeral;
