/**
 * Telefonun paketleyicisi (Metro) kullanılmayan parçayı atmaz: `@tofygo/icons` kökü alınırsa bütün ikonlar uygulamaya girer.
 * Derlenen pakette her ikon kendi dosyasından alınır. Kaynakta yalnızca `from '@tofygo/icons'` yazılır.
 */
export const singleIcons = {
  name: 'tofygo-tek-ikon',
  renderChunk: (code: string): string =>
    code.replace(/^import \{([^}]+)\} from "@tofygo\/icons";$/gm, (_, names: string) =>
      names
        .split(',')
        .map((name) => name.trim())
        .map((name) => {
          const source = name.split(' as ')[0]!;
          return `import { ${name} } from "@tofygo/icons/${source.endsWith('Icon') ? `icons/${source.slice(0, -'Icon'.length)}` : 'motion'}";`;
        })
        .join('\n'),
    ),
};
