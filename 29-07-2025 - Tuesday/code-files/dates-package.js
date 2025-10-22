import { format,addDays } from 'date-fns';

const today = new Date();
const formatted = format(today, 'dd-MM-yyyy');
console.log(formatted); 

const nextWeek = addDays(today, 7);
console.log(format(nextWeek, 'dd-MM-yyyy'));
