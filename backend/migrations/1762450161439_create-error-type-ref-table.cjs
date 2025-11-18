exports.up = async function up(pgm) {
  pgm.createTable(
    { schema: "lit", name: "error_type_ref" },
    {
      id: { type: "uuid", primaryKey: true, default: pgm.func("gen_random_uuid()") },
      error_type_id: { type: "text", notNull: true, unique: true },
      error_type_name: { type: "text", notNull: true },
      description: { type: "text", notNull: true },
      example_word_pair: { type: "text", notNull: true },
      position: { type: "text", notNull: true },
      created_at: { type: "timestamptz", notNull: true, default: pgm.func("now()") },
      updated_at: { type: "timestamptz", notNull: true, default: pgm.func("now()") }
    }
  );

  // Create index on error_type_id for fast lookups
  pgm.createIndex({ schema: "lit", name: "error_type_ref" }, "error_type_id");

  // Create index on position for filtering by position
  pgm.createIndex({ schema: "lit", name: "error_type_ref" }, "position");
};

exports.down = async function down(pgm) {
  pgm.dropTable({ schema: "lit", name: "error_type_ref" });
};
