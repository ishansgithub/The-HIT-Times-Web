export const dropdownsToSections: { [key: string]: string } = {
  "00": "Monday Hues",
  "01": "Campus Raid",
  "02": "Thursday Article",
  "03": "Funny Friday",
  "04": "Viral Corner",
  "05": "Word Worth Millions",
  "06": "College Heracles",
  "07": "Nanotips",
  "08": "Vernacular",
  "09": "Gazette",
  "10": "Reportopolis",
};

/** Home page section order: Monday Hues → Gazette → Reportopolis → rest */
export const HOME_SECTION_ORDER = [
  "00",
  "09",
  "10",
  "01",
  "02",
  "03",
  "04",
  "05",
  "06",
  "07",
  "08",
] as const;
