import type { Pack } from '@ra2remake/engine/packages/content/index.js'
export const roster: Pack = {
  id: 'ww:ra2',
  version: '2.0.0',
  requires: {
    'ww:mechanics': '1.0.0',
  },
}

export const mapSource = { owner: roster.id, folder: 'ra2', optional: false } as const
