import { getCollection } from 'astro:content';

async function debugSlugs() {
    const wikiEntries = await getCollection('wiki');
    console.log('Wiki Slugs:');
    wikiEntries.forEach(entry => {
        console.log(`- ID: ${entry.id}, Slug: ${entry.slug}`);
    });
}

debugSlugs();
