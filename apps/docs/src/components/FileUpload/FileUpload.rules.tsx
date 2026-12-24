import { FileUpload } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const MB = 1024 * 1024;
const none = () => {};
const picker = () => Promise.resolve([]);

export default {
  'say-limits': {
    do: <FileUpload label="Class list" accept={['.csv']} maxBytes={10 * MB} onPick={none} openPicker={picker} />,
    dont: <FileUpload label="Class list" onPick={none} openPicker={picker} />,
  },
  'say-next': {
    do: <FileUpload label="Class list" files={[{ id: 'a', name: 'class.csv', bytes: 14 * MB, state: 'not-yet', message: 'This file is over 10 MB. Pick a smaller one.' }]} onPick={none} onRemove={none} />,
    dont: <FileUpload label="Class list" files={[{ id: 'a', name: 'class.csv', bytes: 14 * MB, state: 'not-yet', message: 'Upload error 413.' }]} onPick={none} onRemove={none} />,
  },
  'say-what': {
    do: <FileUpload label="Word list" description="One word in each row." accept={['.csv']} onPick={none} openPicker={picker} />,
    dont: <FileUpload label="Upload" accept={['.csv']} onPick={none} openPicker={picker} />,
  },
} satisfies RuleExamples;
