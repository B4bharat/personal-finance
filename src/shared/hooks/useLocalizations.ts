import { useQuery } from '@tanstack/react-query';
import { interpolateLocalizedString } from '@/shared/lib/localization';

/**
 * Fetches a localized string for `localizationKey` via the mock localization API,
 * then substitutes `{0}`, `{1}`, … using `args`. While loading or on error, uses
 * `defaultValue` as the template.
 *
 * @example
 * ```tsx
 * import { GOALS_COMMON, defaultValues } from '@personal-finance/src/shared/localizations/localisations';
 *
 * const text = useLocalizedText(
 *   GOALS_COMMON.DROPDOWN_PLACEHOLDER,
 *   defaultValues[GOALS_COMMON.DROPDOWN_PLACEHOLDER],
 *   'category'
 * );
 * ```
 */
export function useLocalizedText(
  localizationKey: string,
  defaultValue: string,
  ...args: (string | number)[]
): string {
  const { data } = useQuery({
    queryKey: ['localization', localizationKey],
    queryFn: async (): Promise<string> => {
      const url = `/api/localization?key=${encodeURIComponent(localizationKey)}`;
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error('Failed to load localization');
      }
      const body = (await res.json()) as { value: string };
      return body.value;
    },
    enabled: Boolean(localizationKey),
  });

  const template = data ?? defaultValue;
  return interpolateLocalizedString(template, args);
}
