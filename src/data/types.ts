export interface County {
  slug: string;
  name: string;
  population: number;
  medianHomePrice: number;
  description: string;
  citySlugs: string[];
  highlights: string[];
  lat: number;
  lng: number;
}

export interface City {
  slug: string;
  name: string;
  countySlug: string;
  population: number;
  medianHomePrice: number;
  medianAge: number;
  description: string;
  zipCodes: string[];
  schoolDistrictSlugs: string[];
  /** districts on the Census boundary map that have no page here */
  otherDistricts: string[];
  lat: number;
  lng: number;
}

export interface Neighborhood {
  slug: string;
  name: string;
  citySlug: string;
  countySlug: string;
  zipCodes: string[];
  /** districts at the center of the neighborhood on the Census map; empty when it was not looked up */
  districts: string[];
  /** what and where it is, in a sentence or two; also shown in lists */
  description: string;
  /** the rest of the story, one string per paragraph */
  more: string[];
  homeTypes: string[];
}

export interface ZipCode {
  zip: string;
  citySlug: string;
  countySlug: string;
  /** 2020 Census counts, land area and center point; null when the Census publishes none for the ZIP code */
  population: number | null;
  homes: number | null;
  squareMiles: number | null;
  lat: number | null;
  lng: number | null;
  schoolDistrictSlugs: string[];
  /** districts on the Census boundary map that have no page here */
  otherDistricts: string[];
}

export interface SchoolDistrict {
  slug: string;
  name: string;
  citySlugs: string[];
  countySlug: string;
  totalSchools: number;
  studentCount: number;
  description: string;
  zipCodes: string[];
  largestSchools: { name: string; students: number }[];
}