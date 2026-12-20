import { buildLegacyTheme } from 'sanity';

// CREAjt-huisstijl: papierwit met blauw, Roboto.
export const thema = buildLegacyTheme({
  '--black': '#171A24',
  '--white': '#FFFFFF',
  '--gray': '#6B7280',
  '--gray-base': '#6B7280',
  '--component-bg': '#FFFFFF',
  '--component-text-color': '#171A24',
  '--brand-primary': '#3C58A4',
  '--default-button-color': '#6B7280',
  '--default-button-primary-color': '#3C58A4',
  '--default-button-success-color': '#2E9E6B',
  '--default-button-warning-color': '#D99A2B',
  '--default-button-danger-color': '#CF5A4E',
  '--state-info-color': '#3C58A4',
  '--state-success-color': '#2E9E6B',
  '--state-warning-color': '#D99A2B',
  '--state-danger-color': '#CF5A4E',
  '--main-navigation-color': '#171A24',
  '--main-navigation-color--inverted': '#FFFFFF',
  '--focus-color': '#3C58A4',
  '--font-family-base': 'Roboto, -apple-system, "Segoe UI", sans-serif',
});
