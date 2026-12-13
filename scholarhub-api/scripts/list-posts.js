const { Client } = require('pg');

const client = new Client({
  connectionString: 'postgresql://postgres.njiomdxbinfqzczlptfp:ScholarHub2026!Secure@aws-1-eu-west-1.pooler.supabase.com:5432/postgres'
});

async function main() {
  await client.connect();
  const res = await client.query('SELECT id, title, category, "isAiAssisted", "createdAt", "authorId" FROM "Post" ORDER BY "createdAt" DESC LIMIT 20');
  console.log('Posts count:', res.rows.length);
  res.rows.forEach(p => {
    console.log(`[${p.createdAt.toISOString()}] (AI: ${p.isAiAssisted}) ${p.category} | ${p.title} | Author: ${p.authorId}`);
  });
  await client.end();
}

main().catch(console.error);
