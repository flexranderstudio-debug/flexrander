import * as countryCodes from "country-codes-list";

const countryDisplayNames = {
  en: new Intl.DisplayNames(["en"], { type: "region" }),
  fr: new Intl.DisplayNames(["fr"], { type: "region" }),
  ar: new Intl.DisplayNames(["ar"], { type: "region" }),
};

export const countriesData = countryCodes
  .all()
  .filter((country) => country.countryCallingCode)
  .map((country) => ({
    countryCode: country.countryCode,
    code: `+${country.countryCallingCode}`,
    name: country.countryNameEn,
    names: {
      en: countryDisplayNames.en.of(country.countryCode) || country.countryNameEn,
      fr: countryDisplayNames.fr.of(country.countryCode) || country.countryNameEn,
      ar: countryDisplayNames.ar.of(country.countryCode) || country.countryNameEn,
    },
    flag: country.flag,
  }));

export const normalizeCountrySearch = (value) => value
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .replace(/[\u0640\u064b-\u065f\u0670]/g, "")
  .toLocaleLowerCase();

export function getLocalizedCountries(locale) {
  return countriesData
    .map((country) => ({
      ...country,
      displayName: country.names[locale] || country.name,
    }))
    .sort((firstCountry, secondCountry) => (
      firstCountry.displayName.localeCompare(secondCountry.displayName, locale, { sensitivity: "base" })
    ));
}

export function filterCountries(countries, searchTerm) {
  const query = normalizeCountrySearch(searchTerm.trim());

  return countries.filter((country) => [
    country.name,
    country.names.en,
    country.names.fr,
    country.names.ar,
    country.code,
  ].some((value) => normalizeCountrySearch(value).includes(query)));
}
