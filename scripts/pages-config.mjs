export const portfolioPaths = ["/", "/certifications", "/projects", "/skills"];

export function pagesBasePath(path = "/") {
  const trimmed = path.replace(/^\/+|\/+$/g, "");
  return trimmed ? `/${trimmed}/` : "/";
}