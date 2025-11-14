import { Property, Required } from "@tsed/schema";

export class LlmCache {
  @Property()
  id?: string;

  @Required()
  @Property()
  prompt_raw: string;

  @Required()
  @Property()
  prompt_hash: string;

  @Required()
  @Property()
  response_json: Record<string, any>;

  @Required()
  @Property()
  expires_at: Date;

  @Property()
  created_at?: Date;

  @Property()
  updated_at?: Date;
}

export class LlmCacheInsert {
  @Required()
  @Property()
  prompt_raw: string;

  @Required()
  @Property()
  response_json: Record<string, any>;
}

export class LlmCacheQuery {
  @Required()
  @Property()
  prompt_raw: string;
}
