/** Hikâyelerin örnek görselleri: marka deposunun öğretim ve kelime çizimlerinden küçültüldü. Pakete girmez. */
import antNest from './ant-nest.webp';
import greenhouse from './greenhouse.webp';
import lakeVan1 from './lake-van-1.webp';
import lakeVan2 from './lake-van-2.webp';
import lakeVan3 from './lake-van-3.webp';
import lakeVan4 from './lake-van-4.webp';
import museum from './museum.webp';
import istanbul from './scene-istanbul.webp';
import london from './scene-london.webp';
import station from './station.webp';
import telescope from './telescope.webp';
import apple from './word-apple.webp';
import bicycle from './word-bicycle.webp';
import bread from './word-bread.webp';
import camera from './word-camera.webp';
import clock from './word-clock.webp';
import hat from './word-hat.webp';
import key from './word-key.webp';
import map from './word-map.webp';
import orange from './word-orange.webp';
import suitcase from './word-suitcase.webp';
import tea from './word-tea.webp';
import umbrella from './word-umbrella.webp';

/** 4:3 öğretim görselleri. */
export const pictures = { antNest, greenhouse, museum, station, telescope };
/** Van Gölü'nün dört adımı. */
export const lakeVan = [lakeVan1, lakeVan2, lakeVan3, lakeVan4] as const;
/** 16:9 şehir sahneleri. */
export const scenes = { istanbul, london };
/** Kare, saydam zeminli kelime görselleri. */
export const words = { apple, bicycle, bread, camera, clock, hat, key, map, orange, suitcase, tea, umbrella };
