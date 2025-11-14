exports.up = async function up(pgm) {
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

  // Create index on error_type for filtering by error type
  pgm.createIndex({ schema: "lit", name: "instructional_rules_map" }, "error_type");

  // Create index on skill_domain for filtering by skill domain
  pgm.createIndex({ schema: "lit", name: "instructional_rules_map" }, "skill_domain");
};

exports.down = async function down(pgm) {
  pgm.dropTable({ schema: "lit", name: "instructional_rules_map" });
};
