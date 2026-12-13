const { Client } = require('pg');
const client = new Client({
  connectionString: 'postgresql://postgres.njiomdxbinfqzczlptfp:ScholarHub2026!Secure@aws-1-eu-west-1.pooler.supabase.com:5432/postgres'
});

async function main() {
  await client.connect();

  // Find posts by human users
  const updateRes = await client.query(`
    UPDATE "Post"
    SET "createdAt" = NOW(), "updatedAt" = NOW()
    WHERE "authorId" IN (
      SELECT id FROM "User" WHERE email NOT LIKE 'bot_%'
    )
    RETURNING id, title, "createdAt";
  `);

  console.log(`Updated ${updateRes.rows.length} human student posts to current timestamp:`);
  updateRes.rows.forEach(p => console.log(`- ${p.title} (${p.id}) at ${p.createdAt.toISOString()}`));

  await client.end();
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
