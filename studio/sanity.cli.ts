import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: '1qkr7z72',
    dataset: 'production'
  },
  // Studio address: https://mateogonzales.sanity.studio
  studioHost: 'mateogonzales',
  deployment: {
    appId: 'zahh9gegaso4af02qufaksl7',
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/studio/latest-version-of-sanity#k47faf43faf56
     */
    autoUpdates: true,
  },
})
