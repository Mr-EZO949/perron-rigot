export const KZ_PHONE_PATTERN = "\\+7 [0-9]{3} [0-9]{3} [0-9]{2}-[0-9]{2}";
export const KZ_PHONE_EXAMPLE = "+7 777 777 77-77";

const KZ_PHONE_REGEX = /^\+7 \d{3} \d{3} \d{2}-\d{2}$/;

export function formatKzPhoneInput(value: string): string {
  let digits = value.replace(/\D/g, "");

  if (digits.startsWith("7") || digits.startsWith("8")) {
    digits = digits.slice(1);
  }

  digits = digits.slice(0, 10);

  const first = digits.slice(0, 3);
  const second = digits.slice(3, 6);
  const third = digits.slice(6, 8);
  const fourth = digits.slice(8, 10);

  let formatted = "+7";
  if (first) formatted += ` ${first}`;
  if (second) formatted += ` ${second}`;
  if (third) formatted += ` ${third}`;
  if (fourth) formatted += `-${fourth}`;

  return formatted;
}

export function isValidKzPhone(value: string): boolean {
  return KZ_PHONE_REGEX.test(value.trim());
}
