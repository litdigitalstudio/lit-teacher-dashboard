import { Property, Required } from "@tsed/schema";

export class ErrorTypeRef {
  @Property()
  id?: string;

  @Required()
  @Property()
  error_type_id: string;

  @Required()
  @Property()
  error_type_name: string;

  @Required()
  @Property()
  description: string;

  @Required()
  @Property()
  example_word_pair: string;

  @Required()
  @Property()
  position: string;

  @Property()
  created_at?: string;

  @Property()
  updated_at?: string;
}
