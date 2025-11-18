exports.up = async function up(pgm) {
  pgm.createTable(
    { schema: "lit", name: "phoneme_errors_rollup" },
    {
      id: { type: "uuid", primaryKey: true, default: pgm.func("gen_random_uuid()") },
      student_id: { type: "text", notNull: true },
      student_name: { type: "text", notNull: true },
      primary_error_type_id: { type: "text", notNull: true },

      // Top 5 phoneme error data
      top1_phoneme: { type: "text" },
      top1_error_pct: { type: "numeric" },
      top2_phoneme: { type: "text" },
      top2_error_pct: { type: "numeric" },
      top3_phoneme: { type: "text" },
      top3_error_pct: { type: "numeric" },
      top4_phoneme: { type: "text" },
      top4_error_pct: { type: "numeric" },
      top5_phoneme: { type: "text" },
      top5_error_pct: { type: "numeric" },

      // Individual phoneme accuracy scores
      phoneme_p_p: { type: "numeric" },
      phoneme_b_b: { type: "numeric" },
      phoneme_t_t: { type: "numeric" },
      phoneme_d_d: { type: "numeric" },
      phoneme_k_c: { type: "numeric" },
      phoneme_k_k: { type: "numeric" },
      phoneme_g_g: { type: "numeric" },
      phoneme_m_m: { type: "numeric" },
      phoneme_n_n: { type: "numeric" },
      phoneme_f_f: { type: "numeric" },
      phoneme_v_v: { type: "numeric" },
      phoneme_s_s: { type: "numeric" },
      phoneme_z_z: { type: "numeric" },
      phoneme_a_a: { type: "numeric" },
      phoneme_e_e: { type: "numeric" },
      phoneme_i_i: { type: "numeric" },
      phoneme_o_o: { type: "numeric" },
      phoneme_u_u: { type: "numeric" },

      date_range: { type: "integer", notNull: true },
      created_at: { type: "timestamptz", notNull: true, default: pgm.func("now()") },
      updated_at: { type: "timestamptz", notNull: true, default: pgm.func("now()") }
    }
  );

  // Create index on student_id for fast student lookups
  pgm.createIndex({ schema: "lit", name: "phoneme_errors_rollup" }, "student_id");

  // Create index on primary_error_type_id for filtering by error type
  pgm.createIndex({ schema: "lit", name: "phoneme_errors_rollup" }, "primary_error_type_id");

  // Create index on date_range for time-based queries
  pgm.createIndex({ schema: "lit", name: "phoneme_errors_rollup" }, "date_range");

  // Create composite index on student_id and date_range for efficient student-specific queries
  pgm.createIndex({ schema: "lit", name: "phoneme_errors_rollup" }, ["student_id", "date_range"]);
};

exports.down = async function down(pgm) {
  pgm.dropTable({ schema: "lit", name: "phoneme_errors_rollup" });
};
