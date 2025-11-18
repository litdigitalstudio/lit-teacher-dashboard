exports.up = async function up(pgm) {
  pgm.createTable(
    { schema: "lit", name: "consonant_confusions_ref" },
    {
      id: { type: "uuid", primaryKey: true, default: pgm.func("gen_random_uuid()") },
      target_consonant: { type: "text", notNull: true },
      error_consonant: { type: "text", notNull: true },
      top_consonant_confusion: { type: "text", notNull: true },
      example_min_pair: { type: "text", notNull: true },
      top1_cause_id: { type: "integer", notNull: false },
      top2_cause_id: { type: "integer", notNull: false },
      top3_cause_id: { type: "integer", notNull: false },
      feature_overlap: { type: "text", notNull: false },
      notes: { type: "text", notNull: false },
      created_at: { type: "timestamptz", notNull: true, default: pgm.func("now()") },
      updated_at: { type: "timestamptz", notNull: true, default: pgm.func("now()") }
    }
  );

  pgm.createIndex({ schema: "lit", name: "consonant_confusions_ref" }, "top_consonant_confusion");
};

exports.down = async function down(pgm) {
  pgm.dropTable({ schema: "lit", name: "consonant_confusions_ref" });
};
