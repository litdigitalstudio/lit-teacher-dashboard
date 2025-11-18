exports.up = async function up(pgm) {
  pgm.createTable(
    { schema: "lit", name: "error_type_cause_ref" },
    {
      id: { type: "uuid", primaryKey: true, default: pgm.func("gen_random_uuid()") },
      error_type_id: { type: "text", notNull: true },
      cause_id: { type: "integer", notNull: true },
      cause: { type: "text", notNull: true },
      significance: { type: "text", notNull: false },
      weight: { type: "numeric", notNull: false },
      cause_reference: { type: "text", notNull: false },
      created_at: { type: "timestamptz", notNull: true, default: pgm.func("now()") },
      updated_at: { type: "timestamptz", notNull: true, default: pgm.func("now()") }
    }
  );

  // Create index on error_type_id for fast lookups
  pgm.createIndex({ schema: "lit", name: "error_type_cause_ref" }, "error_type_id");

  // Create index on cause_id for fast lookups
  pgm.createIndex({ schema: "lit", name: "error_type_cause_ref" }, "cause_id");

  // Create composite index for finding causes by error type
  pgm.createIndex({ schema: "lit", name: "error_type_cause_ref" }, ["error_type_id", "cause_id"]);
};

exports.down = async function down(pgm) {
  pgm.dropTable({ schema: "lit", name: "error_type_cause_ref" });
};
