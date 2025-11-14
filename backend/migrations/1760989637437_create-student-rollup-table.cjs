exports.up = async function up(pgm) {
  // Create the new student_rollup table based on student_rollup_14day.csv structure
  pgm.createTable(
    { schema: "lit", name: "student_rollup" },
    {
      id: { type: "uuid", primaryKey: true, default: pgm.func("gen_random_uuid()") },
      class_id: { type: "text", notNull: true },
      student_id: { type: "text", notNull: true },
      student_color: { type: "text" },
      student_name: { type: "text", notNull: true },
      sessions_completed_count: { type: "integer", notNull: true },
      attempts_total_count: { type: "integer", notNull: true },
      words_attempted_count: { type: "integer", notNull: true },
      phonemes_attempted_count: { type: "integer", notNull: true },
      words_error_count: { type: "integer", notNull: true },
      unique_phoneme_error_count: { type: "integer" },
      phoneme_error_count: { type: "integer", notNull: true },
      word_accuracy_count: { type: "integer", notNull: true },
      phoneme_accuracy_count: { type: "integer", notNull: true },
      initial_deletion_count: { type: "integer" },
      final_deletion_count: { type: "integer" },
      short_vowel_substitution_count: { type: "integer" },
      consonant_substitution_count: { type: "integer" },
      insertion_count: { type: "integer" },
      top_deletion_pattern: { type: "text" },
      top_vowel_confusion: { type: "text" },
      top_consonant_confusion: { type: "text" },
      top1_count: { type: "integer" },
      top2_count: { type: "integer" },
      top3_count: { type: "integer" },
      date_range_start: { type: "date", notNull: true },
      date_range_end: { type: "date", notNull: true },
      date_range: { type: "integer" },
      performance_group: { type: "text", notNull: true },
      top1_error_type_id: { type: "text" },
      top2_error_type_id: { type: "text" },
      top3_error_type_id: { type: "text" },
      created_at: { type: "timestamptz", notNull: true, default: pgm.func("now()") },
      updated_at: { type: "timestamptz", notNull: true, default: pgm.func("now()") }
    }
  );

  // Create indexes for better query performance
  pgm.createIndex({ schema: "lit", name: "student_rollup" }, "class_id");
  pgm.createIndex({ schema: "lit", name: "student_rollup" }, "student_id");
  pgm.createIndex({ schema: "lit", name: "student_rollup" }, "performance_group");
  pgm.createIndex({ schema: "lit", name: "student_rollup" }, "date_range_start");
  pgm.createIndex({ schema: "lit", name: "student_rollup" }, "date_range_end");

  // Create composite indexes for common query patterns
  pgm.createIndex({ schema: "lit", name: "student_rollup" }, ["class_id", "student_id"]);
  pgm.createIndex({ schema: "lit", name: "student_rollup" }, ["class_id", "date_range_start", "date_range_end"]);
  pgm.createIndex({ schema: "lit", name: "student_rollup" }, ["student_id", "date_range_start", "date_range_end"]);

  // Create unique constraint to prevent duplicate entries for the same class-student-date range combination
  pgm.addConstraint(
    { schema: "lit", name: "student_rollup" },
    "unique_class_student_date_range",
    "UNIQUE(class_id, student_id, date_range_start, date_range_end)"
  );
};

exports.down = async function down(pgm) {
  // Drop the new student_rollup table
  pgm.dropTable({ schema: "lit", name: "student_rollup" });
};
