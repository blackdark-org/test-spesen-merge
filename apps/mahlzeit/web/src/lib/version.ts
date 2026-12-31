const REPO_URL = "https://github.com/BlackDark/spesen";
const TAG_PREFIX = "mahlzeit-";
const SEMVER_RE = /^v?(\d+\.\d+\.\d+(?:-[0-9A-Za-z.]+)?)$/;

export type VersionLinkInfo = {
  label: string;
  href: string;
};

/** Format the running server version and its GitHub link. */
export function versionLinkInfo(version: string | undefined): VersionLinkInfo | null {
  const raw = version?.trim();
  if (!raw) return null;
  const match = SEMVER_RE.exec(raw);
  if (match) {
    const label = `v${match[1]}`;
    return { label, href: `${REPO_URL}/releases/tag/${TAG_PREFIX}${label}` };
  }
  return { label: raw, href: REPO_URL };
}
