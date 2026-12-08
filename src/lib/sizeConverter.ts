export const audiences = ["men", "women", "kids"] as const;
export const kinds = ["clothing", "shoes"] as const;
export const systems = ["EU", "ES", "UK", "US", "INT"] as const;

export type Audience = (typeof audiences)[number];
export type Kind = (typeof kinds)[number];
export type System = (typeof systems)[number];
export type SizeRow = Readonly<Record<System, string>>;

// ES uses the EU label in these tables. Each tuple lists EU, UK, US and INT.
// INT is a letter size for clothing and the CM/JP label for shoes.
type ReferenceRow = readonly [eu: string, uk: string, us: string, international: string];

function table(entries: readonly ReferenceRow[]): readonly SizeRow[] {
  return entries.map(([EU, UK, US, INT]) => ({ EU, ES: EU, UK, US, INT }));
}

export const sizeTables: Record<Kind, Record<Audience, readonly SizeRow[]>> = {
  clothing: {
    // Reference convention for suit jackets. UK and US labels are chest sizes in inches.
    men: table([
      ["42", "32", "32", "XXS"],
      ["44", "34", "34", "XS"],
      ["46", "36", "36", "S"],
      ["48", "38", "38", "M"],
      ["50", "40", "40", "L"],
      ["52", "42", "42", "XL"],
      ["54", "44", "44", "XXL"],
      ["56", "46", "46", "3XL"],
    ]),
    // Common UK high-street dress convention. Letter labels are reference groupings.
    women: table([
      ["32", "4", "0", "XXS"],
      ["34", "6", "2", "XS"],
      ["36", "8", "4", "S"],
      ["38", "10", "6", "S"],
      ["40", "12", "8", "M"],
      ["42", "14", "10", "M"],
      ["44", "16", "12", "L"],
      ["46", "18", "14", "L"],
      ["48", "20", "16", "XL"],
      ["50", "22", "18", "XXL"],
    ]),
    // Reference groupings for school-age tops. EU labels denote nominal height in cm.
    kids: table([
      ["110", "4–5", "5", "XS"],
      ["116", "5–6", "6", "S"],
      ["122", "6–7", "7", "S"],
      ["128", "7–8", "8", "M"],
      ["134", "8–9", "9", "M"],
      ["140", "9–10", "10", "L"],
      ["146", "10–11", "11", "L"],
      ["152", "11–12", "12", "XL"],
      ["158", "12–13", "13", "XL"],
      ["164", "13–14", "14", "XXL"],
    ]),
  },
  shoes: {
    // Selected rows from Nike's adult and big-kids shoe charts (CM/JP column).
    men: table([
      ["39", "5.5", "6.5", "24.5"],
      ["40", "6", "7", "25"],
      ["40.5", "6.5", "7.5", "25.5"],
      ["41", "7", "8", "26"],
      ["42", "7.5", "8.5", "26.5"],
      ["42.5", "8", "9", "27"],
      ["43", "8.5", "9.5", "27.5"],
      ["44", "9", "10", "28"],
      ["44.5", "9.5", "10.5", "28.5"],
      ["45", "10", "11", "29"],
      ["45.5", "10.5", "11.5", "29.5"],
      ["46", "11", "12", "30"],
      ["47", "11.5", "12.5", "30.5"],
      ["47.5", "12", "13", "31"],
    ]),
    women: table([
      ["35.5", "2.5", "5", "22"],
      ["36", "3", "5.5", "22.5"],
      ["36.5", "3.5", "6", "23"],
      ["37.5", "4", "6.5", "23.5"],
      ["38", "4.5", "7", "24"],
      ["38.5", "5", "7.5", "24.5"],
      ["39", "5.5", "8", "25"],
      ["40", "6", "8.5", "25.5"],
      ["40.5", "6.5", "9", "26"],
      ["41", "7", "9.5", "26.5"],
      ["42", "7.5", "10", "27"],
      ["42.5", "8", "10.5", "27.5"],
      ["43", "8.5", "11", "28"],
      ["44", "9", "11.5", "28.5"],
    ]),
    kids: table([
      ["35.5", "3", "3.5Y", "22.5"],
      ["36", "3.5", "4Y", "23"],
      ["36.5", "4", "4.5Y", "23.5"],
      ["37.5", "4.5", "5Y", "23.5"],
      ["38", "5", "5.5Y", "24"],
      ["38.5", "5.5", "6Y", "24"],
      ["39", "6", "6.5Y", "24.5"],
      ["40", "6", "7Y", "25"],
    ]),
  },
};

export function convertSize(kind: Kind, audience: Audience, from: System, size: string): readonly SizeRow[] {
  const label = size.trim().toUpperCase().replace(/,/g, ".").replace(/\s*[-–]\s*/g, "–");
  return label ? sizeTables[kind][audience].filter((row) => row[from] === label) : [];
}
