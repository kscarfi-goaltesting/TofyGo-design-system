/** Tek hareketi ayrı iş parçacığında kurar: üretim çekirdek sayısı kadar hızlanır. */
import { parentPort, workerData } from 'node:worker_threads';
import { buildTofy } from './tofy.ts';

const { name, file } = workerData as { name: string; file: string };
parentPort!.postMessage(buildTofy(name, file));
