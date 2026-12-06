import { defaultBrand, type Brand } from './brand.js';
import {
  generateBrandCss,
  generateKeycloakCss,
  generateNativewind,
  generateTokensCss,
} from './generate.js';

/** Todos os arquivos gerados para uma marca, por nome de arquivo. */
export function brandFiles(brand: Brand = defaultBrand): Record<string, string> {
  const nativewind = generateNativewind(brand);
  return {
    'tokens.css': generateTokensCss(brand),
    'brand.css': generateBrandCss(brand),
    'keycloak.css': generateKeycloakCss(brand),
    'nativewind.js': nativewind.esm,
    'nativewind.cjs': nativewind.cjs,
    'nativewind.d.ts': nativewind.dts,
    'nativewind.css': nativewind.css,
  };
}
