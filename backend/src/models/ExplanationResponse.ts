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
  body: string;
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
  closing: string;
}

export class ExplanationWhyIsItHappening {
  @Required()
  @Property(String)
  @ArrayOf(String)
  bullets: string[];

  @Required()
  @Property(String)
  @ArrayOf(String)
  language_variation_notes: string[];
}

export class ExplanationResponse {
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
