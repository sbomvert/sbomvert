import { CYCLONEDX_PROVIDERS } from '../index';
import { CycloneDxBom, CycloneDxComponent } from '../../cyclonedx/types';
import { cycloneDxAdapter } from './cyclonedx';

const bom = (components: CycloneDxComponent[]): CycloneDxBom =>
  ({ bomFormat: 'CycloneDX', specVersion: '1.5', version: 1, components }) as CycloneDxBom;

describe('CycloneDX packages nested in components', () => {
  test('a package nested under a component, at any depth, is read as an entry of its own', () => {
    const doc = bom([
      {
        type: 'library',
        name: 'apt',
        purl: 'pkg:deb/debian/apt@2.6',
        components: [
          {
            type: 'library',
            name: 'libapt',
            purl: 'pkg:deb/debian/libapt@2.6',
            components: [{ type: 'library', name: 'deeper', purl: 'pkg:deb/debian/deeper@1' }],
          },
        ],
      } as CycloneDxComponent,
    ]);
    expect(cycloneDxAdapter.packages(doc).map(c => c.name)).toEqual(['apt', 'libapt', 'deeper']);
  });

  test('components without a purl stay with the package they were nested under', () => {
    const doc = bom([
      {
        type: 'application',
        name: 'app',
        purl: 'pkg:npm/app@1',
        components: [
          { type: 'file', name: 'readme' } as CycloneDxComponent,
          { type: 'library', name: 'dep', purl: 'pkg:npm/dep@2' } as CycloneDxComponent,
        ],
      } as CycloneDxComponent,
    ]);
    const [app, dep] = cycloneDxAdapter.packages(doc);
    expect(app.components?.map(c => c.name)).toEqual(['readme']);
    expect(dep.name).toBe('dep');
    expect(dep.components).toBeUndefined();
  });

  test('written back, a nested package is top-level, and the files that were nested with its parent stay there', () => {
    const doc = bom([
      {
        type: 'application',
        name: 'app',
        purl: 'pkg:npm/app@1',
        components: [
          { type: 'file', name: 'readme' } as CycloneDxComponent,
          { type: 'library', name: 'dep', purl: 'pkg:npm/dep@2' } as CycloneDxComponent,
        ],
      } as CycloneDxComponent,
    ]);
    const written = cycloneDxAdapter.withPackages(doc, cycloneDxAdapter.packages(doc));
    expect(written.components!.map(c => c.name)).toEqual(['app', 'dep']);
    expect(written.components![0].components!.map(c => c.name)).toEqual(['readme']);
    expect(written.components![1].components).toBeUndefined();
  });

  test('a tool translator reads the nested packages, so each gets its canonical form', () => {
    const doc = bom([
      {
        type: 'application',
        name: 'app',
        purl: 'pkg:npm/app@1',
        components: [{ type: 'library', name: 'left-pad', purl: 'pkg:npm/left-pad@1.3.0' } as CycloneDxComponent],
      } as CycloneDxComponent,
    ]);
    const { packages } = CYCLONEDX_PROVIDERS.trivy.toCanonical(doc);
    expect(packages.map(p => p.pkg.name)).toEqual(['app', 'left-pad']);
    expect(packages[1].canonical).toMatchObject({ name: 'left-pad', version: '1.3.0' });
  });
});
