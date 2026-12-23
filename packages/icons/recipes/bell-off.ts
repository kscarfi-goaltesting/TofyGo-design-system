import { defineIcon, slash, solar } from '../build/lib/recipe.ts';

export default defineIcon({ basedOn: 'bell-bold', layers: slash(solar('bell').map((add) => ({ add }))) });
