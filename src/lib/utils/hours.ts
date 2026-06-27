/** Clinic hours — Mon–Fri 09:00–21:00, weekends closed */
export const clinicHours = {
  openHour: 9,
  openMinute: 0,
  closeHour: 21,
  closeMinute: 0,
  /** 1 = Monday … 5 = Friday */
  openDays: [1, 2, 3, 4, 5] as const,
  display: '09:00–21:00'
} as const;

export type ClinicStatus = {
  isOpen: boolean;
  isWeekend: boolean;
  day: number;
};

/** Uses the visitor's local date & time (browser clock). */
export function getClinicStatus(now = new Date()): ClinicStatus {
  const day = now.getDay();
  const minutes = now.getHours() * 60 + now.getMinutes();
  const openStart = clinicHours.openHour * 60 + clinicHours.openMinute;
  const openEnd = clinicHours.closeHour * 60 + clinicHours.closeMinute;
  const isWeekend = day === 0 || day === 6;
  const isWeekday = clinicHours.openDays.includes(day as (typeof clinicHours.openDays)[number]);
  const isOpen = isWeekday && minutes >= openStart && minutes < openEnd;

  return { isOpen, isWeekend, day };
}
