/** Tek hareketi ayrı iş parçacığında kurar: üretim çekirdek sayısı kadar hızlanır. */
import { parentPort, workerData } from 'node:worker_threads';
import { type Entry, build } from './motions.ts';

parentPort!.postMessage(build(workerData as Entry));
