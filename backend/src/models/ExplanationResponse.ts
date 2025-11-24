import { ArrayOf, Property, Required } from "@tsed/schema";

export class ExplanationHeading {
  @Required()
  @Property()
  text: string;

  @Required()
  @Property()
  emphasis: string;
}

export class ExplanationWhat {
  @Required()
  @Property()
  title: string;

  @Required()
  @Property()
  text: string;
}

export class ExplanationWhyToAddress {
  @Required()
  @Property()
  importance: string;

  @Required()
  @Property()
  class_impact: string;

  @Required()
  @Property()
  class_impact_emphasis: string;

  @Required()
  @Property()
  closing: string;
}

export class ExplanationWhyIsItHappening {
  @Required()
  @Property(String)
  text: string;

  @Required()
  @Property(String)
  @ArrayOf(String)
  language_variation_notes: string[];
}

export class ExplanationResponse {
  @Property()
  class_id?: string;

  @Property()
  error_type_id?: string;

  @Property()
  error_type_name?: string;

  @Required()
  @Property()
  heading: ExplanationHeading;

  @Required()
  @Property()
  what: ExplanationWhat;

  @Required()
  @Property()
  why_to_address: ExplanationWhyToAddress;

  @Required()
  @Property()
  why_is_it_happening: ExplanationWhyIsItHappening;
}
