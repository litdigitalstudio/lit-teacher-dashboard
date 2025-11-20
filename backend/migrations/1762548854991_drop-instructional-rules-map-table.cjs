exports.up = async function up(pgm) {
  // Drop the instructional_rules_map table
  pgm.dropTable({ schema: "lit", name: "instructional_rules_map" });
};

exports.down = async function down(pgm) {
  // Recreate the instructional_rules_map table if migration is rolled back
  pgm.createTable(
    { schema: "lit", name: "instructional_rules_map" },
    {
      id: { type: "uuid", primaryKey: true, default: pgm.func("gen_random_uuid()") },
      error_type: { type: "text", notNull: true },
      skill_domain: { type: "text", notNull: true },
      target_skill: { type: "text", notNull: true },
      primary_ufli_routine: { type: "text", notNull: true },
      instructional_action_input: { type: "text", notNull: true },
      selector_logic: { type: "text", notNull: true },
      phoneme_source: { type: "text", notNull: true },
      position_constraint: { type: "text", notNull: true },
      min_pairs: { type: "boolean", notNull: true },
      max_words: { type: "integer", notNull: true },
      ufli_reference: { type: "text", notNull: true },
      notes_for_llm: { type: "text", notNull: true },
      created_at: { type: "timestamptz", notNull: true, default: pgm.func("now()") },
      updated_at: { type: "timestamptz", notNull: true, default: pgm.func("now()") }
    }
  );

  // Recreate indexes on error_type and skill_domain
  pgm.createIndex({ schema: "lit", name: "instructional_rules_map" }, "error_type");
  pgm.createIndex({ schema: "lit", name: "instructional_rules_map" }, "skill_domain");
};
