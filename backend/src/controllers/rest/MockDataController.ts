import { Controller } from "@tsed/di";
import { Inject } from "@tsed/di";
import { Post, Returns } from "@tsed/schema";
import { constants as fsConstants, promises as fsPromises } from "fs";
import path from "path";
import { fileURLToPath } from "url";

import { PG_CONNECTION } from "../../db/PostgresConnection.js";
import { JwtAuth } from "../../decorators/AuthDecorator.js";
import { parseCsv } from "../../utils/parseCsv.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

@Controller("/mock-data")
@JwtAuth()
export class MockDataController {
  @Inject(PG_CONNECTION) private pool: any;
  private classRollupsCsvPath = path.resolve(__dirname, "../../../data/rollup/class_rollup.csv");
  private studentRollupsCsvPath = path.resolve(__dirname, "../../../data/rollup/student_rollup.csv");
  private instructionalRulesMapCsvPath = path.resolve(__dirname, "../../../data/rollup/instructional_rules_map.csv");
  private errorTypeRefCsvPath = path.resolve(__dirname, "../../../data/rollup/error_type_ref.csv");
  private errorTypeCauseRefCsvPath = path.resolve(__dirname, "../../../data/rollup/error_type_cause_ref.csv");
  private phonemeErrorsRollupCsvPath = path.resolve(__dirname, "../../../data/rollup/phoneme_errors_rollup.csv");
  private instructionalRulesRefCsvPath = path.resolve(__dirname, "../../../data/rollup/instructional_rules_ref.csv");
  private vowelConfusionsRefCsvPath = path.resolve(__dirname, "../../../data/rollup/vowel_confusions_ref.csv");
  private consonantConfusionsRefCsvPath = path.resolve(__dirname, "../../../data/rollup/consonant_confusions_ref.csv");

  /**
   * Ingests all CSV files in the data directory into the database
   */
  @Post("/ingest")
  @Returns(200, String)
  async ingestMockData(): Promise<string> {
    try {
      await this.ingestClassRollups();
      await this.ingestStudentRollups();
      await this.ingestInstructionalRulesMap();
      await this.ingestErrorTypeRef();
      await this.ingestErrorTypeCauseRef();
      await this.ingestPhonemeErrorsRollup();
      await this.ingestInstructionalRulesRef();
      await this.ingestVowelConfusionsRef();
      await this.ingestConsonantConfusionsRef();
    } catch (err: any) {
      return err.message;
    }

    return "Mock data ingestion complete.";
  }

  private async ingestClassRollups(): Promise<void> {
    const client = await this.pool.connect();
    try {
      await client.query("BEGIN");
      await client.query("DELETE FROM lit.class_rollup");

      await fsPromises.access(this.classRollupsCsvPath, fsConstants.R_OK);
      const classRollups = await parseCsv(this.classRollupsCsvPath, { headers: true, ignoreEmpty: true });
      for (const rollup of classRollups as any[]) {
        // Parse and clean the data
        const representativeExamples =
          typeof rollup.representative_examples_json === "string"
            ? rollup.representative_examples_json
            : JSON.stringify(rollup.representative_examples_json);

        const isPriority = 1 === parseInt(rollup.is_priority, 10);
        const timestamp = rollup.timestamp === "#########" ? "2025-10-15" : rollup.timestamp;

        await client.query(
          `INSERT INTO lit.class_rollup (
            class_id, error_type_id, avg_error_pct_class, students_affected_count,
            students_affected_pct, top1_confusion, top2_confusion, top3_confusion, priority_rank, is_priority, 
            performance_group, date_range, timestamp, representative_examples_json,
            voicing, place, manner, phoneme_hotspot, repeat_count
          ) VALUES (
            $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19
          )`,
          [
            rollup.class_id,
            rollup.error_type_id,
            parseFloat(rollup.avg_error_pct_class),
            parseInt(rollup.students_affected_count, 10),
            parseFloat(rollup.students_affected_pct),
            rollup.top1_confusion || null,
            rollup.top2_confusion || null,
            rollup.top3_confusion || null,
            parseInt(rollup.priority_rank, 10),
            isPriority,
            rollup.performance_group,
            rollup.date_range || "7",
            timestamp,
            representativeExamples,
            rollup.voicing || null,
            rollup.place || null,
            rollup.manner || null,
            rollup.phoneme_hotspot || null,
            parseInt(rollup.repeat_count, 10)
          ]
        );
      }

      await client.query("COMMIT");
      console.log(`Successfully ingested ${classRollups.length} class rollup records`);
    } catch (err: any) {
      await client.query("ROLLBACK");
      console.error("Error ingesting class rollups:", err);
      throw err;
    } finally {
      client.release();
    }
  }

  private async ingestStudentRollups(): Promise<void> {
    await fsPromises.access(this.studentRollupsCsvPath, fsConstants.R_OK);
    const rollups = await parseCsv(this.studentRollupsCsvPath, { headers: true, ignoreEmpty: true });
    const client = await this.pool.connect();
    try {
      await client.query("BEGIN");
      await client.query("DELETE FROM lit.student_rollup");
      for (const rollup of rollups as any[]) {
        await client.query(
          `INSERT INTO lit.student_rollup (
            class_id, student_id, student_color, student_name, sessions_completed_count, attempts_total_count,
            words_attempted_count, phonemes_attempted_count, words_error_count, unique_phoneme_error_count,
            phoneme_error_count, word_accuracy_count, phoneme_accuracy_count, initial_deletion_count,
            final_deletion_count, short_vowel_substitution_count, consonant_substitution_count,
            insertion_count, top_deletion_pattern, top_vowel_confusion, top_consonant_confusion,
            top1_count, top2_count, top3_count, date_range_start, date_range_end, date_range,
            performance_group, top1_error_type_id, top2_error_type_id, top3_error_type_id
          ) VALUES (
            $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20, $21, $22, $23, $24, $25, $26, $27, $28, $29, $30, $31
          ) RETURNING *`,
          [
            rollup.class_id,
            rollup.student_id,
            rollup.student_color || null,
            rollup.student_name,
            parseInt(rollup.sessions_completed_count, 10),
            parseInt(rollup.attempts_total_count, 10),
            parseInt(rollup.words_attempted_count, 10),
            parseInt(rollup.phonemes_attempted_count, 10),
            parseInt(rollup.words_error_count, 10),
            rollup.unique_phoneme_error_count ? parseInt(rollup.unique_phoneme_error_count, 10) : null,
            parseInt(rollup.phoneme_error_count, 10),
            parseInt(rollup.word_accuracy_count, 10),
            parseInt(rollup.phoneme_accuracy_count, 10),
            rollup.initial_deletion_count ? parseInt(rollup.initial_deletion_count, 10) : null,
            rollup.final_deletion_count ? parseInt(rollup.final_deletion_count, 10) : null,
            rollup.short_vowel_substitution_count ? parseInt(rollup.short_vowel_substitution_count, 10) : null,
            rollup.consonant_substitution_count ? parseInt(rollup.consonant_substitution_count, 10) : null,
            rollup.insertion_count ? parseInt(rollup.insertion_count, 10) : null,
            rollup.top_deletion_pattern || null,
            rollup.top_vowel_confusion || null,
            rollup.top_consonant_confusion || null,
            rollup.top1_count ? parseInt(rollup.top1_count, 10) : null,
            rollup.top2_count ? parseInt(rollup.top2_count, 10) : null,
            rollup.top3_count ? parseInt(rollup.top3_count, 10) : null,
            rollup.date_range_start,
            rollup.date_range_end,
            rollup.date_range ? parseInt(rollup.date_range, 10) : null,
            rollup.performance_group,
            rollup.top1_error_type_id || null,
            rollup.top2_error_type_id || null,
            rollup.top3_error_type_id || null
          ]
        );
      }
      await client.query("COMMIT");
    } catch (err: any) {
      await client.query("ROLLBACK");
      throw err;
    } finally {
      client.release();
    }
  }

  private async ingestInstructionalRulesMap(): Promise<void> {
    await fsPromises.access(this.instructionalRulesMapCsvPath, fsConstants.R_OK);
    const rules = await parseCsv(this.instructionalRulesMapCsvPath, { headers: true, ignoreEmpty: true });
    const client = await this.pool.connect();
    try {
      await client.query("BEGIN");
      await client.query("DELETE FROM lit.instructional_rules_map");
      for (const rule of rules as any[]) {
        await client.query(
          `INSERT INTO lit.instructional_rules_map (
            error_type, skill_domain, target_skill, primary_ufli_routine, instructional_action_input,
            selector_logic, phoneme_source, position_constraint, min_pairs, max_words,
            ufli_reference, notes_for_llm
          ) VALUES (
            $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12
          ) RETURNING *`,
          [
            rule.error_type,
            rule.skill_domain,
            rule.target_skill,
            rule.primary_ufli_routine,
            rule.instructional_action_input,
            rule.selector_logic,
            rule.phoneme_source,
            rule.position_constraint,
            rule.min_pairs === "TRUE" || rule.min_pairs === true,
            parseInt(rule.max_words, 10),
            rule.ufli_reference,
            rule.notes_for_llm
          ]
        );
      }
      await client.query("COMMIT");
    } catch (err: any) {
      await client.query("ROLLBACK");
      throw err;
    } finally {
      client.release();
    }
  }

  private async ingestErrorTypeRef(): Promise<void> {
    await fsPromises.access(this.errorTypeRefCsvPath, fsConstants.R_OK);
    const errorTypes = await parseCsv(this.errorTypeRefCsvPath, { headers: true, ignoreEmpty: true });
    const client = await this.pool.connect();
    try {
      await client.query("BEGIN");
      await client.query("DELETE FROM lit.error_type_ref");
      for (const errorType of errorTypes as any[]) {
        await client.query(
          `INSERT INTO lit.error_type_ref (
            error_type_id, error_type_name, description, example_word_pair, position
          ) VALUES (
            $1, $2, $3, $4, $5
          ) RETURNING *`,
          [errorType.error_type_id, errorType.error_type_name, errorType.description, errorType.example_word_pair, errorType.position]
        );
      }
      await client.query("COMMIT");
    } catch (err: any) {
      await client.query("ROLLBACK");
      throw err;
    } finally {
      client.release();
    }
  }

  private async ingestErrorTypeCauseRef(): Promise<void> {
    await fsPromises.access(this.errorTypeCauseRefCsvPath, fsConstants.R_OK);
    const errorTypeCauses = await parseCsv(this.errorTypeCauseRefCsvPath, { headers: true, ignoreEmpty: true });
    const client = await this.pool.connect();
    try {
      await client.query("BEGIN");
      await client.query("DELETE FROM lit.error_type_cause_ref");
      for (const errorTypeCause of errorTypeCauses as any[]) {
        // Handle multiple error type IDs in a single cell (e.g., "E001, E002")
        const errorTypeIds = errorTypeCause.error_type_id.split(",").map((id: string) => id.trim());

        for (const errorTypeId of errorTypeIds) {
          await client.query(
            `INSERT INTO lit.error_type_cause_ref (
              error_type_id, cause_id, cause, significance, weight, cause_reference
            ) VALUES (
              $1, $2, $3, $4, $5, $6
            ) RETURNING *`,
            [
              errorTypeId,
              parseInt(errorTypeCause.cause_id, 10),
              errorTypeCause.cause,
              errorTypeCause.significance || null,
              errorTypeCause.weight ? parseFloat(errorTypeCause.weight) : null,
              errorTypeCause.cause_reference || null
            ]
          );
        }
      }
      await client.query("COMMIT");
    } catch (err: any) {
      await client.query("ROLLBACK");
      throw err;
    } finally {
      client.release();
    }
  }

  private async ingestPhonemeErrorsRollup(): Promise<void> {
    await fsPromises.access(this.phonemeErrorsRollupCsvPath, fsConstants.R_OK);
    const rollups = await parseCsv(this.phonemeErrorsRollupCsvPath, { headers: true, ignoreEmpty: true });
    const client = await this.pool.connect();
    try {
      await client.query("BEGIN");
      await client.query("DELETE FROM lit.phoneme_errors_rollup");
      for (const rollup of rollups as any[]) {
        await client.query(
          `INSERT INTO lit.phoneme_errors_rollup (
            student_id, student_name, primary_error_type_id,
            top1_phoneme, top1_error_pct, top2_phoneme, top2_error_pct, top3_phoneme, top3_error_pct,
            top4_phoneme, top4_error_pct, top5_phoneme, top5_error_pct,
            phoneme_p_p, phoneme_b_b, phoneme_t_t, phoneme_d_d, phoneme_k_c, phoneme_k_k,
            phoneme_g_g, phoneme_m_m, phoneme_n_n, phoneme_f_f, phoneme_v_v, phoneme_s_s,
            phoneme_z_z, phoneme_a_a, phoneme_e_e, phoneme_i_i, phoneme_o_o, phoneme_u_u,
            date_range
          ) VALUES (
            $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20, $21, $22, $23, $24, $25, $26, $27, $28, $29, $30, $31, $32
          ) RETURNING *`,
          [
            rollup.student_id,
            rollup.student_name,
            rollup.primary_error_type_id,
            rollup.top1_phoneme || null,
            rollup.top1_error_pct ? parseFloat(rollup.top1_error_pct) : null,
            rollup.top2_phoneme || null,
            rollup.top2_error_pct ? parseFloat(rollup.top2_error_pct) : null,
            rollup.top3_phoneme || null,
            rollup.top3_error_pct ? parseFloat(rollup.top3_error_pct) : null,
            rollup.top4_phoneme || null,
            rollup.top4_error_pct ? parseFloat(rollup.top4_error_pct) : null,
            rollup.top5_phoneme || null,
            rollup.top5_error_pct ? parseFloat(rollup.top5_error_pct) : null,
            rollup["/p/_p"] ? parseFloat(rollup["/p/_p"]) : null,
            rollup["/b/_b"] ? parseFloat(rollup["/b/_b"]) : null,
            rollup["/t/_t"] ? parseFloat(rollup["/t/_t"]) : null,
            rollup["/d/_d"] ? parseFloat(rollup["/d/_d"]) : null,
            rollup["/k/_c"] ? parseFloat(rollup["/k/_c"]) : null,
            rollup["/k/_k"] ? parseFloat(rollup["/k/_k"]) : null,
            rollup["/g/_g"] ? parseFloat(rollup["/g/_g"]) : null,
            rollup["/m/_m"] ? parseFloat(rollup["/m/_m"]) : null,
            rollup["/n/_n"] ? parseFloat(rollup["/n/_n"]) : null,
            rollup["/f/_f"] ? parseFloat(rollup["/f/_f"]) : null,
            rollup["/v/_v"] ? parseFloat(rollup["/v/_v"]) : null,
            rollup["/s/_s"] ? parseFloat(rollup["/s/_s"]) : null,
            rollup["/z/_z"] ? parseFloat(rollup["/z/_z"]) : null,
            rollup["/a/_a"] ? parseFloat(rollup["/a/_a"]) : null,
            rollup["/e/_e"] ? parseFloat(rollup["/e/_e"]) : null,
            rollup["/i/_i"] ? parseFloat(rollup["/i/_i"]) : null,
            rollup["/o/_o"] ? parseFloat(rollup["/o/_o"]) : null,
            rollup["/u/_u"] ? parseFloat(rollup["/u/_u"]) : null,
            rollup.date_range ? parseInt(rollup.date_range, 10) : null
          ]
        );
      }
      await client.query("COMMIT");
    } catch (err: any) {
      await client.query("ROLLBACK");
      throw err;
    } finally {
      client.release();
    }
  }

  private async ingestInstructionalRulesRef(): Promise<void> {
    await fsPromises.access(this.instructionalRulesRefCsvPath, fsConstants.R_OK);
    const instructionalRules = await parseCsv(this.instructionalRulesRefCsvPath, { headers: true, ignoreEmpty: true });
    const client = await this.pool.connect();
    try {
      await client.query("BEGIN");
      await client.query("DELETE FROM lit.instructional_rules_ref");
      for (const rule of instructionalRules as any[]) {
        await client.query(
          `INSERT INTO lit.instructional_rules_ref (
            cause_id, instructional_rule_id, primary_ufli_routine, instructional_action_input,
            observable_action_step, impact, action_reference, bloom_link, phoneme_source
          ) VALUES (
            $1, $2, $3, $4, $5, $6, $7, $8, $9
          ) RETURNING *`,
          [
            parseInt(rule.cause_id, 10),
            parseInt(rule.instructional_rule_id, 10),
            rule.primary_ufli_routine,
            rule.instructional_action_input,
            rule.observable_action_step,
            rule.impact,
            rule.action_reference || null,
            rule.bloom_link || null,
            rule.phoneme_source || null
          ]
        );
      }
      await client.query("COMMIT");
    } catch (err: any) {
      await client.query("ROLLBACK");
      throw err;
    } finally {
      client.release();
    }
  }

  private async ingestVowelConfusionsRef(): Promise<void> {
    await fsPromises.access(this.vowelConfusionsRefCsvPath, fsConstants.R_OK);
    const vowelConfusions = await parseCsv(this.vowelConfusionsRefCsvPath, { headers: true, ignoreEmpty: true });
    const client = await this.pool.connect();
    try {
      await client.query("BEGIN");
      await client.query("DELETE FROM lit.vowel_confusions_ref");
      for (const confusion of vowelConfusions as any[]) {
        await client.query(
          `INSERT INTO lit.vowel_confusions_ref (
            target_vowel, error_vowel, top_vowel_confusion, example_min_pair,
            top1_cause_id, top2_cause_id, top3_cause_id
          ) VALUES (
            $1, $2, $3, $4, $5, $6, $7
          ) RETURNING *`,
          [
            confusion.target_vowel,
            confusion.error_vowel,
            confusion.top_vowel_confusion,
            confusion.example_min_pair,
            confusion.top1_cause_id ? parseInt(confusion.top1_cause_id, 10) : null,
            confusion.top2_cause_id ? parseInt(confusion.top2_cause_id, 10) : null,
            confusion.top3_cause_id ? parseInt(confusion.top3_cause_id, 10) : null
          ]
        );
      }
      await client.query("COMMIT");
    } catch (err: any) {
      await client.query("ROLLBACK");
      throw err;
    } finally {
      client.release();
    }
  }

  private async ingestConsonantConfusionsRef(): Promise<void> {
    await fsPromises.access(this.consonantConfusionsRefCsvPath, fsConstants.R_OK);
    const consonantConfusions = await parseCsv(this.consonantConfusionsRefCsvPath, { headers: true, ignoreEmpty: true });
    const client = await this.pool.connect();
    try {
      await client.query("BEGIN");
      await client.query("DELETE FROM lit.consonant_confusions_ref");
      for (const confusion of consonantConfusions as any[]) {
        await client.query(
          `INSERT INTO lit.consonant_confusions_ref (
            target_consonant, error_consonant, top_consonant_confusion, example_min_pair,
            top1_cause_id, top2_cause_id, top3_cause_id, feature_overlap, notes
          ) VALUES (
            $1, $2, $3, $4, $5, $6, $7, $8, $9
          ) RETURNING *`,
          [
            confusion.target_consonant,
            confusion.error_consonant,
            confusion.top_consonant_confusion,
            confusion.example_min_pair,
            confusion.top1_cause_id ? parseInt(confusion.top1_cause_id, 10) : null,
            confusion.top2_cause_id ? parseInt(confusion.top2_cause_id, 10) : null,
            confusion.top3_cause_id ? parseInt(confusion.top3_cause_id, 10) : null,
            confusion.feature_overlap || null,
            confusion.notes || null
          ]
        );
      }
      await client.query("COMMIT");
    } catch (err: any) {
      await client.query("ROLLBACK");
      throw err;
    } finally {
      client.release();
    }
  }
}
