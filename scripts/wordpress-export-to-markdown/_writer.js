import chalk from 'chalk';
import fs from 'fs';
import { DateTime } from 'luxon';
import path from 'path';
import YAML from 'yaml';
import * as shared from './_shared.js';

// More removed posts than this in one run usually means a partial export.
export const MAX_REMOVED_POSTS = 20

export async function writeFilesPromise (posts, config) {
  await assertNoMassDeletionPromise(posts, config)
  await writeMarkdownFilesPromise(posts, config)
  await cleanupDeletedPostsPromise(posts, config)
  await writeImageFilesPromise(posts, config)
}

// Runs before anything is written, so an aborted run leaves the archive untouched.
async function assertNoMassDeletionPromise (posts, config) {
  if (config.allowMassDelete) return

  const exportedIds = new Set(posts.map(post => post.frontmatter.id))
  // Renamed posts keep their ID, so only IDs that left the export count here.
  const removedIds = new Set((await findExistingPosts(config.output))
    .map(file => file.id)
    .filter(id => !exportedIds.has(id)))

  if (removedIds.size > MAX_REMOVED_POSTS) {
    throw new Error(
      `${removedIds.size} existing posts are missing from the export (limit: ${MAX_REMOVED_POSTS}). ` +
      'This usually means a partial export, so nothing was written or deleted. ' +
      'Pass --allow-mass-delete=true to remove them on purpose.'
    )
  }
}

async function findExistingPosts (dir) {
  const posts = []
  for (const filePath of await findMarkdownFiles(dir)) {
    try {
      const content = await fs.promises.readFile(filePath, 'utf8')
      const frontmatterMatch = content.match(/^---\n([\s\S]*?)\n---/)
      const id = frontmatterMatch && getFrontmatterId(frontmatterMatch[1])
      if (id) posts.push({ path: filePath, id })
    } catch (ex) {
      // Skip files that can't be read
      console.log(chalk.yellow('[SKIP]') + ' Could not read ' + filePath)
    }
  }
  return posts
}

async function cleanupDeletedPostsPromise (posts, config) {
  console.log('\nChecking for deleted posts...')

  const expectedPaths = new Map(posts.map(post => [
    post.frontmatter.id,
    path.resolve(getPostPath(post, config))
  ]))

  // Collect files whose post left the export or moved to another path
  const filesToDelete = (await findExistingPosts(config.output))
    .filter(file => path.resolve(file.path) !== expectedPaths.get(file.id))

  // Delete the files
  if (filesToDelete.length > 0) {
    console.log(chalk.yellow(`Found ${filesToDelete.length} deleted post(s) to remove:`))
    for (const file of filesToDelete) {
      try {
        await fs.promises.unlink(file.path)
        console.log(chalk.red('[DELETED]') + ' ' + path.basename(file.path) + ' (ID: ' + file.id + ')')
      } catch (ex) {
        console.log(chalk.red('[FAILED]') + ' Could not delete ' + file.path)
      }
    }
  } else {
    console.log(chalk.green('No deleted posts found.'))
  }
}

async function findMarkdownFiles (dir) {
  const files = []
  
  try {
    const entries = await fs.promises.readdir(dir, { withFileTypes: true })
    
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name)
      
      if (entry.isDirectory()) {
        const subFiles = await findMarkdownFiles(fullPath)
        files.push(...subFiles)
      } else if (entry.isFile() && entry.name.endsWith('.md')) {
        files.push(fullPath)
      }
    }
  } catch (ex) {
    // Directory doesn't exist yet, that's fine
  }
  
  return files
}

async function processPayloadsPromise (payloads, loadFunc, config) {
  const promises = payloads.map(payload => new Promise((resolve, reject) => {
    setTimeout(async () => {
      try {
        const data = await loadFunc(payload.item, config)
        await writeFile(payload.destinationPath, data)
        console.log(chalk.green('[OK]') + ' ' + payload.name)
        resolve()
      } catch (ex) {
        console.log(chalk.red('[FAILED]') + ' ' + payload.name + ' ' + chalk.red('(' + ex.toString() + ')'))
        reject()
      }
    }, payload.delay)
  }))

  const results = await Promise.allSettled(promises)
  const failures = results.filter(result => result.status === 'rejected')
  const failedCount = failures.length
  if (failedCount === 0) {
    console.log('Done, got them all!')
  } else {
    console.log('Done, but with ' + chalk.red(failedCount + ' failed') + '.')
    throw new AggregateError(failures.map(result => result.reason), `${failedCount} file operation(s) failed`)
  }
}

async function writeFile (destinationPath, data) {
  await fs.promises.mkdir(path.dirname(destinationPath), { recursive: true })
  await fs.promises.writeFile(destinationPath, data)
}

async function writeMarkdownFilesPromise (posts, config) {
  console.log('\nSaving posts...')

  // Local writes need no throttling, unlike the image downloads below.
  const failures = []
  for (const post of posts) {
    try {
      await writeFile(getPostPath(post, config), serializeMarkdownFile(post))
      console.log(chalk.green('[OK]') + ' ' + post.meta.slug)
    } catch (ex) {
      console.log(chalk.red('[FAILED]') + ' ' + post.meta.slug + ' ' + chalk.red('(' + ex.toString() + ')'))
      failures.push(ex)
    }
  }

  if (failures.length === 0) {
    console.log('Done, got them all!')
  } else {
    console.log('Done, but with ' + chalk.red(failures.length + ' failed') + '.')
    throw new AggregateError(failures, `${failures.length} file operation(s) failed`)
  }
}

export function serializeMarkdownFile (post) {
  assertStringFrontmatter(post.frontmatter)
  const frontmatter = YAML.stringify(post.frontmatter, {
    defaultKeyType: 'PLAIN',
    defaultStringType: 'QUOTE_DOUBLE',
    doubleQuotedAsJSON: true,
    lineWidth: 0
  })
  const body = post.content ? `\n${post.content}\n` : ''
  return `---\n${frontmatter}---\n${body}`
}

async function writeImageFilesPromise (posts, config) {
  // collect image data from all posts into a single flattened array of payloads
  let delay = 0
  const payloads = posts.flatMap(post => {
    const postPath = getPostPath(post, config)
    const imagesDir = path.join(path.dirname(postPath), 'images')
    return post.meta.imageUrls.map(imageUrl => {
      const filename = shared.getFilenameFromUrl(imageUrl)
      const payload = {
        item: imageUrl,
        name: filename,
        destinationPath: path.join(imagesDir, filename),
        delay
      }
      delay += 100
      return payload
    })
  })

  if (payloads.length > 0) {
    console.log('\nDownloading and saving images...')
    await processPayloadsPromise(payloads, loadImageFilePromise)
  } else {
    console.log('\nNo images to download and save...')
  }
}

async function loadImageFilePromise (imageUrl) {
  try {
    const response = await fetch(imageUrl);
    if (!response.ok) {
      const error = new Error(response.status.toString());
      error.statusCode = response.status;
      throw error;
    }
    const arrayBuffer = await response.arrayBuffer();
    return Buffer.from(arrayBuffer);
  } catch (ex) {
    if (ex.statusCode) {
      // simplify to just the status code
      ex.message = ex.statusCode.toString();
    }
    throw ex;
  }
}

export function getPostPath (post, config) {
  const dt = DateTime.fromISO(post.frontmatter.date);

  // start with base output dir
  const pathSegments = [config.output]

  if (config.yearFolders) {
    pathSegments.push(dt.toFormat('yyyy'))
  }

  if (config.monthFolders) {
    pathSegments.push(dt.toFormat('LL'))
  }

  // create slug fragment, possibly date prefixed
  let slugFragment = post.meta.slug
  if (config.prefixDate) {
    slugFragment = dt.toFormat('yyyy-LL-dd') + '-' + slugFragment
  }

  // use slug fragment as folder or filename as specified
  if (config.postFolders) {
    pathSegments.push(slugFragment, 'index.md')
  } else {
    pathSegments.push(slugFragment + '.md')
  }

  return path.join(...pathSegments);
}

function getFrontmatterId (frontmatter) {
  try {
    const parsed = YAML.parse(frontmatter)
    if (typeof parsed?.id === 'string') return parsed.id
  } catch {
    // Fall back to the legacy line format so malformed old files can be moved.
  }

  return frontmatter.match(/^id:\s*"?([^"\s]+)"?$/m)?.[1]
}

function assertStringFrontmatter (frontmatter) {
  for (const [key, value] of Object.entries(frontmatter)) {
    const valid = typeof value === 'string' ||
      (Array.isArray(value) && value.every(item => typeof item === 'string'))
    if (!valid) {
      throw new TypeError(`Frontmatter field ${key} must be a string or an array of strings`)
    }
  }
}
