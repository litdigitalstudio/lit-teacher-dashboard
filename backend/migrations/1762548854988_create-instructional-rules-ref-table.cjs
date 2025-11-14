exports.up = async function up(pgm) {
  pgm.createTable(
    { schema: "lit", name: "instructional_rules_ref" },
    {
      id: { type: "uuid", primaryKey: true, default: pgm.func("gen_random_uuid()") },
      cause_id: { type: "integer", notNull: true },
      instructional_rule_id: { type: "integer", notNull: true },
      primary_ufli_routine: { type: "text", notNull: true },
      instructional_action_input: { type: "text", notNull: true },
      observable_action_step: { type: "text", notNull: true },
      impact: { type: "text", notNull: true },
      action_reference: { type: "text", notNull: false },
      bloom_link: { type: "text", notNull: false },
      phoneme_source: { type: "text", notNull: false },
      created_at: { type: "timestamptz", notNull: true, default: pgm.func("now()") },
      updated_at: { type: "timestamptz", notNull: true, default: pgm.func("now()") }
    }
  );

  // Create index on cause_id for filtering by cause
  pgm.createIndex({ schema: "lit", name: "instructional_rules_ref" }, "cause_id");

  // Create index on instructional_rule_id for filtering by rule
  pgm.createIndex({ schema: "lit", name: "instructional_rules_ref" }, "instructional_rule_id");
};

exports.down = async function down(pgm) {
  pgm.dropTable({ schema: "lit", name: "instructional_rules_ref" });
};
