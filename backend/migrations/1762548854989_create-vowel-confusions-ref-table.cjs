exports.up = async function up(pgm) {
  pgm.createTable(
    { schema: "lit", name: "vowel_confusions_ref" },
    {
      id: { type: "uuid", primaryKey: true, default: pgm.func("gen_random_uuid()") },
      target_vowel: { type: "text", notNull: true },
      error_vowel: { type: "text", notNull: true },
      top_vowel_confusion: { type: "text", notNull: true },
      example_min_pair: { type: "text", notNull: true },
      top1_cause_id: { type: "integer", notNull: false },
      top2_cause_id: { type: "integer", notNull: false },
      top3_cause_id: { type: "integer", notNull: false },
      created_at: { type: "timestamptz", notNull: true, default: pgm.func("now()") },
      updated_at: { type: "timestamptz", notNull: true, default: pgm.func("now()") }
    }
  );

  pgm.createIndex({ schema: "lit", name: "vowel_confusions_ref" }, "top_vowel_confusion");
};

exports.down = async function down(pgm) {
  pgm.dropTable({ schema: "lit", name: "vowel_confusions_ref" });
};
