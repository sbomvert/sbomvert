import { keepSpellingIfSame } from '../common';
import { CycloneDxBom, CycloneDxComponent } from '../../cyclonedx/types';
import { FormatAdapter } from '../types';

// In CDX a compnent may list other components
const flattenPackages = (c: CycloneDxComponent): CycloneDxComponent[] => {
  const { components = [], ...rest } = c;
  const files = components.filter(n => !n.purl);
  return [
    { ...rest, ...(files.length ? { components: files } : {}) },
    ...components.filter(n => n.purl).flatMap(flattenPackages),
  ];
};


export const cycloneDxAdapter: FormatAdapter<CycloneDxBom, CycloneDxComponent> = {
  packages: bom => (bom.components ?? []).flatMap(flattenPackages),
  withPackages: (bom, components) => (bom.components ? { ...bom, components } : bom),

  view: c => ({ purls: c.purl ? [c.purl] : [], version: c.version }),

  write(c, { purls, version }) {
    if (!c.purl) return c;
    const written: CycloneDxComponent = { ...c, purl: keepSpellingIfSame(c.purl, purls[0]) };
    if (version !== undefined) written.version = version;
    return written;
  },

  // the nested files and the CPE belong to the original package
  copy(c, idSuffix, name) {
    const { components: _, cpe: __, ...rest } = c;
    return c['bom-ref'] ? { ...rest, name, 'bom-ref': c['bom-ref'] + idSuffix } : { ...rest, name };
  },
};
