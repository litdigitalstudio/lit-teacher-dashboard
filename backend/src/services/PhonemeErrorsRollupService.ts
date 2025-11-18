import { Inject, Service } from "@tsed/di";
import { Pool } from "pg";

import { PG_CONNECTION } from "../db/PostgresConnection.js";
import { PhonemeErrorsRollup } from "../models/PhonemeErrorsRollup.js";

@Service()
export class PhonemeErrorsRollupService {
  @Inject(PG_CONNECTION)
  private pool: Pool;

  /**
   * Find phoneme error data for a specific student
   */
  async findByStudentId(studentId: string): Promise<PhonemeErrorsRollup[]> {
    const query = `
      SELECT * FROM lit.phoneme_errors_rollup 
      WHERE student_id = $1 
      ORDER BY date_range DESC
    `;
    const { rows } = await this.pool.query<PhonemeErrorsRollup>(query, [studentId]);
    return rows.map(this.mapRowToPhonemeErrorsRollup);
  }

  /**
   * Find phoneme error data for students in a specific class
   */
  async findByClassId(classId: string): Promise<PhonemeErrorsRollup[]> {
    const query = `
      SELECT per.* 
      FROM lit.phoneme_errors_rollup per
      JOIN lit.student_rollup sr ON per.student_id = sr.student_id
      WHERE sr.class_id = $1
      ORDER BY per.student_name, per.date_range DESC
    `;
    const { rows } = await this.pool.query<PhonemeErrorsRollup>(query, [classId]);
    return rows.map(this.mapRowToPhonemeErrorsRollup);
  }

  /**
   * Find phoneme error data filtered by primary error type
   */
  async findByErrorType(errorTypeId: string): Promise<PhonemeErrorsRollup[]> {
    const query = `
      SELECT * FROM lit.phoneme_errors_rollup 
      WHERE primary_error_type_id = $1 
      ORDER BY student_name, date_range DESC
    `;
    const { rows } = await this.pool.query<PhonemeErrorsRollup>(query, [errorTypeId]);
    return rows.map(this.mapRowToPhonemeErrorsRollup);
  }

  /**
   * Find phoneme error data for students in a class with a specific error type
   */
  async findByClassIdAndErrorType(classId: string, errorTypeId: string): Promise<PhonemeErrorsRollup[]> {
    const query = `
      SELECT per.* 
      FROM lit.phoneme_errors_rollup per
      JOIN lit.student_rollup sr ON per.student_id = sr.student_id
      WHERE sr.class_id = $1 AND per.primary_error_type_id = $2
      ORDER BY per.student_name, per.date_range DESC
    `;
    const { rows } = await this.pool.query<PhonemeErrorsRollup>(query, [classId, errorTypeId]);
    return rows.map(this.mapRowToPhonemeErrorsRollup);
  }

  /**
   * Find students with the highest error rate for a specific phoneme
   */
  async findByTopPhoneme(phoneme: string, limit: number = 10): Promise<PhonemeErrorsRollup[]> {
    const query = `
      SELECT * FROM lit.phoneme_errors_rollup 
      WHERE top1_phoneme = $1
      ORDER BY top1_error_pct DESC
      LIMIT $2
    `;
    const { rows } = await this.pool.query<PhonemeErrorsRollup>(query, [phoneme, limit]);
    return rows.map(this.mapRowToPhonemeErrorsRollup);
  }

  /**
   * Get the most recent phoneme error data for all students
   */
  async findMostRecent(): Promise<PhonemeErrorsRollup[]> {
    const query = `
      SELECT DISTINCT ON (student_id) *
      FROM lit.phoneme_errors_rollup
      ORDER BY student_id, date_range DESC
    `;
    const { rows } = await this.pool.query<PhonemeErrorsRollup>(query);
    return rows.map(this.mapRowToPhonemeErrorsRollup);
  }

  /**
   * Get phoneme accuracy statistics for a specific student's latest assessment
   */
  async getPhonemeAccuracyByStudentId(studentId: string): Promise<PhonemeErrorsRollup | null> {
    const query = `
      SELECT * FROM lit.phoneme_errors_rollup 
      WHERE student_id = $1 
      ORDER BY date_range DESC
      LIMIT 1
    `;
    const { rows } = await this.pool.query<PhonemeErrorsRollup>(query, [studentId]);
    return rows.length > 0 ? this.mapRowToPhonemeErrorsRollup(rows[0]) : null;
  }

  private mapRowToPhonemeErrorsRollup(row: any): PhonemeErrorsRollup {
    return {
      ...row,
      created_at: row.created_at?.toISOString?.() || row.created_at,
      updated_at: row.updated_at?.toISOString?.() || row.updated_at
    };
  }
}
