import { Property, Required } from "@tsed/schema";

export class ErrorTypeCauseRef {
  @Property()
  id?: string;

  @Required()
  @Property()
  error_type_id: string;

  @Required()
  @Property()
  cause_id: number;

  @Required()
  @Property()
  cause: string;

  @Property()
  significance?: string;

  @Property()
  weight?: number;

  @Property()
  cause_reference?: string;

  @Property()
  created_at?: string;

  @Property()
  updated_at?: string;
}
