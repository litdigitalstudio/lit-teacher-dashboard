import { Property, Required } from "@tsed/schema";

export class PhonemeErrorsRollup {
  @Property()
  id?: string;

  @Required()
  @Property()
  student_id: string;

  @Required()
  @Property()
  student_name: string;

  @Required()
  @Property()
  primary_error_type_id: string;

  // Top 5 phoneme error data
  @Property()
  top1_phoneme?: string;

  @Property()
  top1_error_pct?: number;

  @Property()
  top2_phoneme?: string;

  @Property()
  top2_error_pct?: number;

  @Property()
  top3_phoneme?: string;

  @Property()
  top3_error_pct?: number;

  @Property()
  top4_phoneme?: string;

  @Property()
  top4_error_pct?: number;

  @Property()
  top5_phoneme?: string;

  @Property()
  top5_error_pct?: number;

  // Individual phoneme accuracy scores
  @Property()
  phoneme_p_p?: number;

  @Property()
  phoneme_b_b?: number;

  @Property()
  phoneme_t_t?: number;

  @Property()
  phoneme_d_d?: number;

  @Property()
  phoneme_k_c?: number;

  @Property()
  phoneme_k_k?: number;

  @Property()
  phoneme_g_g?: number;

  @Property()
  phoneme_m_m?: number;

  @Property()
  phoneme_n_n?: number;

  @Property()
  phoneme_f_f?: number;

  @Property()
  phoneme_v_v?: number;

  @Property()
  phoneme_s_s?: number;

  @Property()
  phoneme_z_z?: number;

  @Property()
  phoneme_a_a?: number;

  @Property()
  phoneme_e_e?: number;

  @Property()
  phoneme_i_i?: number;

  @Property()
  phoneme_o_o?: number;

  @Property()
  phoneme_u_u?: number;

  @Required()
  @Property()
  date_range: number;

  @Property()
  created_at?: string;

  @Property()
  updated_at?: string;
}
