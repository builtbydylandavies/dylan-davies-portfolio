import { certifications, getCertificationSlug } from "../src/content/certifications.mjs";

export const portfolioPaths = ["/", "/certifications", "/projects", "/skills"];
portfolioPaths.push(
  ...certifications.map(
    (certification, index) => `/certificates/${getCertificationSlug(certification, index)}`,
  ),
);

export function pagesBasePath(path = "/") {
  const trimmed = path.replace(/^\/+|\/+$/g, "");
  return trimmed ? `/${trimmed}/` : "/";
}
