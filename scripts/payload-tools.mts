/**
 * Runs Payload's generators through tsx directly.
 *
 * The Payload CLI wraps its own modules with tsx/esm/api's `tsImport`, which
 * currently trips over undici's CacheStorage constructor on Windows + Node 24.
 * Importing the generator modules directly avoids that path.
 */
import { generateImportMap } from '../node_modules/payload/dist/bin/generateImportMap/index.js'
import { generateTypes } from '../node_modules/payload/dist/bin/generateTypes.js'
import config from '../payload.config'

const command = process.argv[2]
const sanitizedConfig = await config

if (command === 'types') {
  await generateTypes(sanitizedConfig)
} else if (command === 'importmap') {
  await generateImportMap(sanitizedConfig)
} else {
  console.error('Usage: npx tsx scripts/payload-tools.ts <types|importmap>')
  process.exit(1)
}
