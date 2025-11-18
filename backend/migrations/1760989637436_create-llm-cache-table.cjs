exports.up = async function up(pgm) {
  pgm.createTable(
    { schema: "lit", name: "llm_cache" },
    {
      id: { type: "uuid", primaryKey: true, default: pgm.func("gen_random_uuid()") },
      prompt_hash: { type: "text", notNull: true },
      prompt_raw: { type: "text", notNull: true },
      response_json: { type: "jsonb", notNull: true },
      expires_at: { type: "timestamptz", notNull: true, default: pgm.func("now() + interval '30 minutes'") },
      created_at: { type: "timestamptz", notNull: true, default: pgm.func("now()") },
      updated_at: { type: "timestamptz", notNull: true, default: pgm.func("now()") }
    }
  );

  // Create indexes for better query performance
  pgm.createIndex({ schema: "lit", name: "llm_cache" }, "prompt_hash");

  // Create function to clean up expired records
  pgm.createFunction(
    "lit.cleanup_expired_llm_cache",
    [],
    {
      returns: "trigger",
      language: "plpgsql",
      replace: true
    },
    `
    BEGIN
      DELETE FROM lit.llm_cache
      WHERE expires_at < NOW();
      RETURN NULL;
    END;
    `
  );

  // Create trigger to run cleanup on INSERT operations
  pgm.createTrigger({ schema: "lit", name: "llm_cache" }, "trigger_cleanup_expired_cache", {
    when: "AFTER",
    operation: "INSERT",
    function: "lit.cleanup_expired_llm_cache",
    level: "STATEMENT"
  });
};

exports.down = async function down(pgm) {
  pgm.dropTrigger({ schema: "lit", name: "llm_cache" }, "trigger_cleanup_expired_cache");
  pgm.dropFunction("lit.cleanup_expired_llm_cache", []);
  pgm.dropTable({ schema: "lit", name: "llm_cache" });
};
