export const stripHref = (input: string): string => {
  const parser = new DOMParser();
  const doc = parser.parseFromString(input, "text/html");
  doc.querySelectorAll("[href]").forEach(el => el.setAttribute("href", ""));
  return doc.body.innerHTML;
};

export const stripClass = (input: string): string => {
  const parser = new DOMParser();
  const doc = parser.parseFromString(input, "text/html");
  doc.querySelectorAll("[class]").forEach(el => el.setAttribute("class", ""));
  return doc.body.innerHTML;
};

export const stripEmail = (input: string): string =>
  input.replace(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi, "[redacted]");