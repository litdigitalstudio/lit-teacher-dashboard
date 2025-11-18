exports.up = async function up(pgm) {
  // Recreate the class_rollup table based on the new data model
  pgm.createTable(
    { schema: "lit", name: "class_rollup" },
    {
      id: { type: "uuid", primaryKey: true, default: pgm.func("gen_random_uuid()") },
      class_id: { type: "text", notNull: true },
      error_type_id: { type: "text", notNull: true },
      avg_error_pct_class: { type: "numeric", notNull: true },
      students_affected_count: { type: "integer", notNull: true },
      students_affected_pct: { type: "numeric", notNull: true },
      top1_confusion: { type: "text" },
      top2_confusion: { type: "text" },
      top3_confusion: { type: "text" },
      priority_rank: { type: "integer", notNull: true },
      is_priority: { type: "boolean", notNull: true },
      performance_group: { type: "text", notNull: true },
      date_range: { type: "text", notNull: true },
      timestamp: { type: "text", notNull: true },
      representative_examples_json: { type: "jsonb", notNull: true },
      voicing: { type: "text" },
      place: { type: "text" },
      manner: { type: "text" },
      phoneme_hotspot: { type: "text" },
      repeat_count: { type: "integer", notNull: true },
      created_at: { type: "timestamptz", notNull: true, default: pgm.func("now()") },
      updated_at: { type: "timestamptz", notNull: true, default: pgm.func("now()") }
    }
  );

  // Create index on class_id for better query performance
  pgm.createIndex({ schema: "lit", name: "class_rollup" }, "class_id");

  // Create index on error_type_id for filtering by error type
  pgm.createIndex({ schema: "lit", name: "class_rollup" }, "error_type_id");

  // Create index on priority_rank for ordering
  pgm.createIndex({ schema: "lit", name: "class_rollup" }, "priority_rank");

  // Create index on timestamp for time-based queries
  pgm.createIndex({ schema: "lit", name: "class_rollup" }, "timestamp");

  // Create index on date_range for filtering by time period
  pgm.createIndex({ schema: "lit", name: "class_rollup" }, "date_range");

  // Create index on performance_group for filtering by performance level
  pgm.createIndex({ schema: "lit", name: "class_rollup" }, "performance_group");
};

exports.down = async function down(pgm) {
  // Drop the new table
  pgm.dropTable({ schema: "lit", name: "class_rollup" });
};
